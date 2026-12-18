import cors from "cors";
import express from "express";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { Award, Experience, Inquiry, Profile, Project, Skill, Starlist } from "./models.js";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const CLIENT_DIST = path.resolve(__dirname, "..", "client", "dist");

export function createApp() {
  const app = express();
  app.use(cors());
  app.use(express.json());

  app.get("/api/health", async (_req, res) => {
    try {
      const projectsLoaded = await Project.countDocuments();
      res.json({
        status: "ok",
        stack: "MERN",
        service: "github-dev-portfolio",
        projects_loaded: projectsLoaded,
      });
    } catch (err) {
      res.status(500).json({ status: "error", detail: err.message });
    }
  });

  app.get("/api/catalog", async (_req, res) => {
    try {
      const [profile, projects, skills, experiences, awards] = await Promise.all([
        Profile.findOne({ key: "primary" }).lean(),
        Project.find().sort({ sort_order: 1 }).lean(),
        Skill.find().sort({ sort_order: 1 }).lean(),
        Experience.find().sort({ sort_order: 1 }).lean(),
        Award.find().sort({ sort_order: 1 }).lean(),
      ]);

      if (!profile) {
        return res.status(500).json({ detail: "Portfolio profile not seeded." });
      }

      return res.json({ profile, projects, skills, experiences, awards });
    } catch (err) {
      return res.status(500).json({ detail: err.message });
    }
  });

  app.get("/api/projects/:slug", async (req, res) => {
    const project = await Project.findOne({ slug: req.params.slug }).lean();
    if (!project) {
      return res.status(404).json({ detail: `Repository '${req.params.slug}' not found.` });
    }
    return res.json(project);
  });

  app.get("/api/stars/:sessionId", async (req, res) => {
    const doc = await Starlist.findOne({ session_id: req.params.sessionId }).lean();
    return res.json({
      session_id: req.params.sessionId,
      starred_slugs: doc ? doc.starred_slugs : [],
    });
  });

  app.post("/api/stars/toggle", async (req, res) => {
    const { session_id, slug } = req.body || {};
    if (!session_id || typeof session_id !== "string" || session_id.trim().length < 3) {
      return res.status(400).json({ detail: "Valid session_id is required." });
    }
    if (!slug || typeof slug !== "string") {
      return res.status(400).json({ detail: "Repository slug is required." });
    }

    const project = await Project.findOne({ slug });
    if (!project) {
      return res.status(404).json({ detail: `Repository '${slug}' not found.` });
    }

    let doc = await Starlist.findOne({ session_id: session_id.trim() });
    if (!doc) {
      doc = new Starlist({ session_id: session_id.trim(), starred_slugs: [] });
    }

    const idx = doc.starred_slugs.indexOf(slug);
    let starred = false;
    if (idx === -1) {
      doc.starred_slugs.push(slug);
      project.stars_count += 1;
      starred = true;
    } else {
      doc.starred_slugs.splice(idx, 1);
      project.stars_count = Math.max(0, project.stars_count - 1);
      starred = false;
    }

    await Promise.all([doc.save(), project.save()]);
    return res.json({
      session_id: doc.session_id,
      slug,
      starred,
      stars_count: project.stars_count,
      starred_slugs: doc.starred_slugs,
    });
  });

  app.get("/api/inquiries", async (req, res) => {
    const rawLimit = Number(req.query.limit ?? 12);
    const limit = Math.max(1, Math.min(Number.isFinite(rawLimit) ? rawLimit : 12, 50));
    const items = await Inquiry.find()
      .sort({ _id: -1 })
      .limit(limit)
      .select("sender_name role_context subject body starred_repos createdAt")
      .lean();
    return res.json(items);
  });

  app.post("/api/inquiries", async (req, res) => {
    const {
      sender_name,
      sender_email,
      role_context = "Recruiter",
      subject,
      body,
      starred_repos = [],
    } = req.body || {};

    const cleanName = typeof sender_name === "string" ? sender_name.trim() : "";
    const cleanEmail = typeof sender_email === "string" ? sender_email.trim() : "";
    const cleanSubject = typeof subject === "string" ? subject.trim() : "";
    const cleanBody = typeof body === "string" ? body.trim() : "";
    const cleanRole =
      typeof role_context === "string" && role_context.trim() ? role_context.trim() : "Recruiter";

    if (cleanName.length < 2) {
      return res.status(422).json({ detail: "Please enter your name (at least 2 characters)." });
    }
    if (!cleanEmail.includes("@") || !cleanEmail.split("@")[1]?.includes(".")) {
      return res.status(422).json({ detail: "Please provide a valid email address." });
    }
    if (cleanSubject.length < 2) {
      return res.status(422).json({ detail: "Please enter an inquiry title." });
    }
    if (cleanBody.length < 5) {
      return res.status(422).json({ detail: "Message must be at least 5 characters." });
    }

    const inquiry = await Inquiry.create({
      sender_name: cleanName,
      sender_email: cleanEmail,
      role_context: cleanRole,
      subject: cleanSubject,
      body: cleanBody,
      starred_repos: Array.isArray(starred_repos) ? starred_repos.map(String) : [],
    });

    return res.status(201).json({
      id: inquiry._id,
      sender_name: inquiry.sender_name,
      role_context: inquiry.role_context,
      subject: inquiry.subject,
      body: inquiry.body,
      starred_repos: inquiry.starred_repos,
      createdAt: inquiry.createdAt,
    });
  });

  if (fs.existsSync(CLIENT_DIST)) {
    app.use(express.static(CLIENT_DIST));
    app.get(/^(?!\/api).*/, (_req, res) => {
      res.sendFile(path.join(CLIENT_DIST, "index.html"));
    });
  }

  return app;
}
