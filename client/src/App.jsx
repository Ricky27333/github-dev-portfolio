import React, { useEffect, useMemo, useRef, useState } from "react";

function getOrCreateSessionId() {
  let id = localStorage.getItem("gh_dev_session_id");
  if (!id) {
    id = "dev_" + Math.random().toString(36).slice(2, 10);
    localStorage.setItem("gh_dev_session_id", id);
  }
  return id;
}

function OctocatMark() {
  return (
    <svg height="28" width="28" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true">
      <path d="M8 0c4.42 0 8 3.58 8 8a8.013 8.013 0 0 1-5.45 7.59c-.4.08-.55-.17-.55-.38 0-.27.01-1.13.01-2.2 0-.75-.25-1.23-.54-1.48 1.78-.2 3.65-.88 3.65-3.95 0-.88-.31-1.59-.82-2.15.08-.2.36-1.02-.08-2.12 0 0-.67-.22-2.2.82-.64-.18-1.32-.27-2-.27-.68 0-1.36.09-2 .27-1.53-1.03-2.2-.82-2.2-.82-.44 1.1-.16 1.92-.08 2.12-.51.56-.82 1.28-.82 2.15 0 3.06 1.86 3.75 3.64 3.95-.23.2-.44.55-.51 1.07-.46.21-1.61.55-2.33-.66-.15-.24-.6-.83-1.23-.82-.67.01-.27.38.01.53.34.19.73.9.82 1.13.16.45.68 1.31 2.69.94 0 .67.01 1.3.01 1.49 0 .21-.15.45-.55.38A7.995 7.995 0 0 1 0 8c0-4.42 3.58-8 8-8Z" />
    </svg>
  );
}

export default function App() {
  const [sessionId] = useState(getOrCreateSessionId);
  const [catalog, setCatalog] = useState(null);
  const [starredSlugs, setStarredSlugs] = useState([]);
  const [inquiries, setInquiries] = useState([]);
  const [activeTab, setActiveTab] = useState("overview");
  const [skillCategory, setSkillCategory] = useState("All");
  const [expFilter, setExpFilter] = useState("All");
  const [search, setSearch] = useState("");
  const [selectedModal, setSelectedModal] = useState(null);
  const [healthOk, setHealthOk] = useState(false);

  const searchInputRef = useRef(null);

  // Inquiry form state
  const [senderName, setSenderName] = useState("");
  const [senderEmail, setSenderEmail] = useState("");
  const [roleContext, setRoleContext] = useState("Recruiter");
  const [subject, setSubject] = useState("");
  const [body, setBody] = useState("");
  const [formState, setFormState] = useState({ type: "", text: "" });

  useEffect(() => {
    function onKeyDown(e) {
      if (
        e.key === "/" &&
        document.activeElement?.tagName !== "INPUT" &&
        document.activeElement?.tagName !== "TEXTAREA"
      ) {
        e.preventDefault();
        searchInputRef.current?.focus();
      } else if (e.key === "Escape") {
        setSelectedModal(null);
      }
    }
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  useEffect(() => {
    async function load() {
      try {
        const [hRes, cRes, sRes, iRes] = await Promise.all([
          fetch("/api/health"),
          fetch("/api/catalog"),
          fetch(`/api/stars/${encodeURIComponent(sessionId)}`),
          fetch("/api/inquiries"),
        ]);
        if (hRes.ok) setHealthOk(true);
        if (cRes.ok) setCatalog(await cRes.json());
        if (sRes.ok) {
          const s = await sRes.json();
          setStarredSlugs(s.starred_slugs || []);
        }
        if (iRes.ok) setInquiries(await iRes.json());
      } catch {
        setHealthOk(false);
      }
    }
    load();
  }, [sessionId]);

  async function toggleStar(slug) {
    try {
      const res = await fetch("/api/stars/toggle", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ session_id: sessionId, slug }),
      });
      if (res.ok) {
        const data = await res.json();
        setStarredSlugs(data.starred_slugs || []);
        setCatalog((prev) =>
          prev
            ? {
                ...prev,
                projects: prev.projects.map((p) =>
                  p.slug === slug ? { ...p, stars_count: data.stars_count } : p
                ),
              }
            : prev
        );
      }
    } catch {
      // Ignore network glitches
    }
  }

  async function handleInquirySubmit(e) {
    e.preventDefault();
    setFormState({ type: "", text: "Submitting issue..." });

    try {
      const res = await fetch("/api/inquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          sender_name: senderName,
          sender_email: senderEmail,
          role_context: roleContext,
          subject,
          body,
          starred_repos: starredSlugs,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.detail || "Could not submit inquiry.");
      }
      setFormState({ type: "ok", text: "Inquiry submitted and saved to MongoDB." });
      setSenderName("");
      setSenderEmail("");
      setSubject("");
      setBody("");
      const iRes = await fetch("/api/inquiries");
      if (iRes.ok) setInquiries(await iRes.json());
    } catch (err) {
      setFormState({ type: "err", text: err.message });
    }
  }

  const q = search.trim().toLowerCase();

  const filteredProjects = useMemo(() => {
    if (!catalog) return [];
    if (!q) return catalog.projects;
    return catalog.projects.filter((p) =>
      (p.repo_name + " " + p.title + " " + p.summary + " " + p.tech_stack.join(" "))
        .toLowerCase()
        .includes(q)
    );
  }, [catalog, q]);

  const skillCategories = useMemo(() => {
    if (!catalog) return ["All"];
    return ["All", ...new Set(catalog.skills.map((s) => s.category))];
  }, [catalog]);

  const filteredSkills = useMemo(() => {
    if (!catalog) return [];
    return catalog.skills.filter((s) => {
      const catOk = skillCategory === "All" || s.category === skillCategory;
      const qOk =
        !q || (s.name + " " + s.tagline + " " + s.description).toLowerCase().includes(q);
      return catOk && qOk;
    });
  }, [catalog, skillCategory, q]);

  const filteredExperiences = useMemo(() => {
    if (!catalog) return [];
    return catalog.experiences.filter((ex) => {
      const kindOk = expFilter === "All" || ex.kind === expFilter;
      const qOk =
        !q ||
        (ex.title + " " + ex.organization + " " + ex.description).toLowerCase().includes(q);
      return kindOk && qOk;
    });
  }, [catalog, expFilter, q]);

  const filteredAwards = useMemo(() => {
    if (!catalog) return [];
    if (!q) return catalog.awards;
    return catalog.awards.filter((aw) =>
      (aw.title + " " + aw.event_name).toLowerCase().includes(q)
    );
  }, [catalog, q]);

  if (!catalog) {
    return (
      <div style={{ padding: 48, textAlign: "center", color: "#8b949e" }}>
        Loading Ricky27333 developer profile...
      </div>
    );
  }

  const { profile } = catalog;
  const showOverview = activeTab === "overview";

  return (
    <div>
      {/* Top GitHub Header */}
      <header className="gh-header">
        <div className="gh-header-top">
          <a
            href="#top"
            className="gh-brand"
            onClick={(e) => {
              e.preventDefault();
              setActiveTab("overview");
            }}
          >
            <OctocatMark />
            <span>{profile.username}</span>
            <span className="gh-slash">/</span>
            <span style={{ color: "#8b949e", fontWeight: 400 }}>portfolio</span>
          </a>

          <div className="gh-search">
            <input
              ref={searchInputRef}
              type="search"
              placeholder="Search repos, Python, AgriNeX, Anchor Cafe..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
            <kbd>/</kbd>
          </div>

          <div className="gh-header-right">
            <button
              className="gh-btn sm"
              onClick={() => setSelectedModal({ type: "resume", data: catalog })}
            >
              Resume.md
            </button>
            <img src="/konduri-hero.jpg" alt={profile.name} className="gh-mini-avatar" />
          </div>
        </div>

        {/* Underline Tabs */}
        <nav className="gh-tabs-bar" aria-label="Profile Sections">
          <div className="gh-tabs-inner">
            <button
              className={`gh-tab ${activeTab === "overview" ? "active" : ""}`}
              onClick={() => setActiveTab("overview")}
            >
              Overview
            </button>
            <button
              className={`gh-tab ${activeTab === "repos" ? "active" : ""}`}
              onClick={() => setActiveTab("repos")}
            >
              Repositories <span className="gh-counter">{catalog.projects.length}</span>
            </button>
            <button
              className={`gh-tab ${activeTab === "skills" ? "active" : ""}`}
              onClick={() => setActiveTab("skills")}
            >
              Skills &amp; Stack <span className="gh-counter">{catalog.skills.length}</span>
            </button>
            <button
              className={`gh-tab ${activeTab === "timeline" ? "active" : ""}`}
              onClick={() => setActiveTab("timeline")}
            >
              Experience &amp; Edu <span className="gh-counter">{catalog.experiences.length}</span>
            </button>
            <button
              className={`gh-tab ${activeTab === "awards" ? "active" : ""}`}
              onClick={() => setActiveTab("awards")}
            >
              Awards <span className="gh-counter">{catalog.awards.length}</span>
            </button>
            <button
              className={`gh-tab ${activeTab === "contact" ? "active" : ""}`}
              onClick={() => setActiveTab("contact")}
            >
              Contact / Inquiry
            </button>
          </div>
        </nav>
      </header>

      {/* Two-Column GitHub Profile */}
      <div className="gh-container" id="top">
        {/* Left Sidebar */}
        <aside className="gh-sidebar">
          <div className="gh-avatar-wrap">
            <img src="/konduri-hero.jpg" alt={profile.name} className="gh-avatar" />
            <div className="gh-status-badge">
              <span className="gh-status-dot" />
              <span>Open to Internships &amp; Builds</span>
            </div>
          </div>

          <div>
            <h1 className="gh-name">{profile.name}</h1>
            <div className="gh-username">{profile.username}</div>
          </div>

          <p className="gh-bio">{profile.headline}</p>

          <div className="gh-sidebar-actions">
            <button
              className="gh-btn primary full"
              onClick={() => setActiveTab("contact")}
            >
              Open an Inquiry
            </button>
            <button
              className="gh-btn full"
              onClick={() => setSelectedModal({ type: "resume", data: catalog })}
            >
              View Resume README
            </button>
          </div>

          <div className="gh-meta-list">
            <div className="gh-meta-item">
              <span className="gh-meta-icon">🏫</span>
              <span>{profile.institution} (ECE 2028)</span>
            </div>
            <div className="gh-meta-item">
              <span className="gh-meta-icon">📍</span>
              <span>{profile.location}</span>
            </div>
            <div className="gh-meta-item">
              <span className="gh-meta-icon">📞</span>
              <span>{profile.phone}</span>
            </div>
            <div className="gh-meta-item">
              <span className="gh-meta-icon">✉️</span>
              <div className="gh-email-stack">
                {profile.emails.map((em) => (
                  <a key={em} href={`mailto:${em}`}>
                    {em}
                  </a>
                ))}
              </div>
            </div>
          </div>

          <div className="gh-links-section">
            <h3>Developer Profiles</h3>
            <div className="gh-link-pills">
              <a
                className="gh-btn sm"
                href={profile.github_url}
                target="_blank"
                rel="noopener noreferrer"
              >
                GitHub ↗
              </a>
              <a
                className="gh-btn sm"
                href={profile.linkedin_url}
                target="_blank"
                rel="noopener noreferrer"
              >
                LinkedIn ↗
              </a>
              <a
                className="gh-btn sm"
                href={profile.bytexl_url}
                target="_blank"
                rel="noopener noreferrer"
              >
                byteXL ↗
              </a>
              <a
                className="gh-btn sm"
                href={profile.hackerrank_url}
                target="_blank"
                rel="noopener noreferrer"
              >
                HackerRank ↗
              </a>
            </div>
          </div>

          <div className="gh-links-section">
            <h3>Achievements</h3>
            <div className="gh-achievements-side">
              {catalog.awards.map((aw) => (
                <div className="gh-award-chip" key={aw.title}>
                  <div className="gh-award-top">
                    <strong>{aw.title}</strong>
                    <span className="gh-award-rank">{aw.rank_label}</span>
                  </div>
                  <div className="gh-award-sub">🏫 {aw.college}</div>
                  <div className="gh-award-sub">📍 {aw.address}</div>
                </div>
              ))}
            </div>
          </div>
        </aside>

        {/* Right Main Column */}
        <main className="gh-main">
          {/* Profile README Card */}
          {(showOverview || q) && (
            <section className="gh-box">
              <div className="gh-box-header">
                <span className="gh-mono">
                  {profile.username} / <strong>README.md</strong>
                </span>
                <span style={{ color: "#8b949e" }}>ECE • AIoT • MERN</span>
              </div>
              <div className="gh-box-body">
                <div className="gh-readme-title">Hi, I'm {profile.name} 👋</div>
                <p style={{ color: "#c9d1d9" }}>{profile.summary}</p>
                <div className="gh-topic-row">
                  <span className="gh-topic">Python</span>
                  <span className="gh-topic">MERN Stack</span>
                  <span className="gh-topic">Embedded C</span>
                  <span className="gh-topic">Machine Learning</span>
                  <span className="gh-topic">IoT &amp; Sensors</span>
                  <span className="gh-topic verified">✓ Pioneer Online Internship</span>
                </div>
              </div>
            </section>
          )}

          {/* Pinned Repositories / Projects */}
          {(showOverview || activeTab === "repos" || q) && (
            <section>
              <div className="gh-section-head">
                <h2>{activeTab === "repos" ? "All Repositories" : "Pinned Repositories"}</h2>
                <span style={{ color: "#8b949e", fontSize: 12 }}>
                  Click any repository to inspect specs, or Star (★) to save in MongoDB
                </span>
              </div>
              <div className="gh-repo-grid">
                {filteredProjects.map((proj) => {
                  const isStarred = starredSlugs.includes(proj.slug);
                  return (
                    <article className="gh-repo-card" key={proj.slug}>
                      <div>
                        <div className="gh-repo-top">
                          <button
                            className="gh-repo-name"
                            onClick={() => setSelectedModal({ type: "project", data: proj })}
                          >
                            📁 {proj.repo_name}
                          </button>
                          <span className="gh-visibility">Public</span>
                        </div>
                        <div style={{ fontSize: 13, fontWeight: 600, marginTop: 4 }}>
                          {proj.title}
                        </div>
                        <p className="gh-repo-desc" style={{ marginTop: 6 }}>
                          {proj.summary}
                        </p>
                      </div>

                      <div className="gh-repo-footer">
                        <div className="gh-lang-wrap">
                          <span
                            className="gh-lang-dot"
                            style={{ backgroundColor: proj.lang_color }}
                          />
                          <span>{proj.primary_lang}</span>
                          <span>• {proj.period}</span>
                        </div>
                        <div style={{ display: "flex", gap: 6, alignItems: "center" }}>
                          {proj.live_url && (
                            <a
                              href={proj.live_url}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="gh-btn sm"
                            >
                              Live ↗
                            </a>
                          )}
                          <button
                            className={`gh-btn sm ${isStarred ? "starred" : ""}`}
                            onClick={() => toggleStar(proj.slug)}
                          >
                            {isStarred ? "★ Starred" : "☆ Star"} ({proj.stars_count})
                          </button>
                        </div>
                      </div>
                    </article>
                  );
                })}
              </div>
            </section>
          )}

          {/* Skills & Stack */}
          {(showOverview || activeTab === "skills" || q) && (
            <section>
              <div className="gh-section-head">
                <h2>Skills &amp; Tech Stack</h2>
                <div className="gh-filter-bar">
                  {skillCategories.map((cat) => (
                    <button
                      key={cat}
                      className={`gh-filter-btn ${skillCategory === cat ? "active" : ""}`}
                      onClick={() => setSkillCategory(cat)}
                    >
                      {cat}
                    </button>
                  ))}
                </div>
              </div>
              <div className="gh-skills-grid">
                {filteredSkills.map((skill) => (
                  <article className="gh-skill-card" key={skill.name}>
                    <div className="gh-repo-top">
                      <strong>{skill.name}</strong>
                      {skill.verified_on && (
                        <span className="gh-topic verified" style={{ fontSize: 10 }}>
                          {skill.verified_on}
                        </span>
                      )}
                    </div>
                    <span style={{ fontSize: 12, color: "#8b949e" }}>{skill.tagline}</span>
                    <div className="gh-bar">
                      <div className="gh-bar-fill" style={{ width: `${skill.level}%` }} />
                    </div>
                    <p style={{ fontSize: 12, color: "#c9d1d9" }}>{skill.description}</p>
                  </article>
                ))}
              </div>
            </section>
          )}

          {/* Experience, Education & Certifications Timeline */}
          {(showOverview || activeTab === "timeline" || q) && (
            <section className="gh-box">
              <div className="gh-box-header">
                <strong>Engineering &amp; Academic Activity</strong>
                <div className="gh-filter-bar">
                  {["All", "Experience", "Education", "Certification"].map((kind) => (
                    <button
                      key={kind}
                      className={`gh-filter-btn ${expFilter === kind ? "active" : ""}`}
                      onClick={() => setExpFilter(kind)}
                    >
                      {kind}
                    </button>
                  ))}
                </div>
              </div>
              <div className="gh-box-body">
                <div className="gh-timeline">
                  {filteredExperiences.map((exp) => (
                    <div className="gh-timeline-item" key={exp.slug}>
                      <div className="gh-timeline-head">
                        <strong>
                          {exp.title} — <span style={{ color: "#58a6ff" }}>{exp.organization}</span>
                        </strong>
                        <span className="gh-visibility">
                          {exp.period} • {exp.badge}
                        </span>
                      </div>
                      <div style={{ fontSize: 12, color: "#8b949e", marginTop: 2 }}>
                        {exp.location}
                      </div>
                      <p style={{ fontSize: 13, color: "#c9d1d9", marginTop: 4 }}>
                        {exp.description}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </section>
          )}

          {/* Awards Tab View */}
          {activeTab === "awards" && (
            <section className="gh-box">
              <div className="gh-box-header">
                <strong>Competitions &amp; Project Expos</strong>
              </div>
              <div className="gh-box-body">
                <div className="gh-skills-grid">
                  {filteredAwards.map((aw) => (
                    <div className="gh-skill-card" key={aw.title}>
                      <span className="gh-award-rank">🏆 {aw.rank_label}</span>
                      <strong>{aw.title}</strong>
                      <span style={{ color: "#e6edf3", fontSize: 12 }}>🏫 {aw.college}</span>
                      <span style={{ color: "#8b949e", fontSize: 12 }}>📍 {aw.address}</span>
                    </div>
                  ))}
                </div>
              </div>
            </section>
          )}

          {/* Open an Inquiry (Issue-Style Contact Form) */}
          {(showOverview || activeTab === "contact") && (
            <section className="gh-box" id="contact-box">
              <div className="gh-box-header">
                <strong>Open an Inquiry (New Issue)</strong>
                <span className="gh-mono" style={{ color: "#8b949e" }}>
                  Saved directly to MongoDB
                </span>
              </div>
              <div className="gh-box-body">
                <form className="gh-issue-form" onSubmit={handleInquirySubmit}>
                  <div className="gh-form-grid">
                    <label className="gh-field">
                      Your Name
                      <input
                        required
                        minLength={2}
                        value={senderName}
                        onChange={(e) => setSenderName(e.target.value)}
                        placeholder="Recruiter / Teammate"
                      />
                    </label>
                    <label className="gh-field">
                      Your Email
                      <input
                        type="email"
                        required
                        value={senderEmail}
                        onChange={(e) => setSenderEmail(e.target.value)}
                        placeholder="you@company.com"
                      />
                    </label>
                  </div>

                  <div className="gh-form-grid">
                    <label className="gh-field">
                      Role
                      <select value={roleContext} onChange={(e) => setRoleContext(e.target.value)}>
                        <option value="Recruiter">Recruiter</option>
                        <option value="Tech Lead">Tech Lead</option>
                        <option value="Client">Client</option>
                        <option value="Teammate">Teammate</option>
                      </select>
                    </label>
                    <label className="gh-field">
                      Title
                      <input
                        required
                        minLength={2}
                        value={subject}
                        onChange={(e) => setSubject(e.target.value)}
                        placeholder="Internship / Full-Stack Collaboration"
                      />
                    </label>
                  </div>

                  <label className="gh-field">
                    Leave a comment
                    <textarea
                      rows={3}
                      required
                      minLength={5}
                      value={body}
                      onChange={(e) => setBody(e.target.value)}
                      placeholder="Describe the role, project, or collaboration..."
                    />
                  </label>

                  <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                    <button className="gh-btn primary" type="submit">
                      Submit new inquiry
                    </button>
                    {formState.text && (
                      <span
                        style={{
                          fontSize: 13,
                          fontWeight: 600,
                          color: formState.type === "err" ? "#f85149" : "#3fb950",
                        }}
                      >
                        {formState.text}
                      </span>
                    )}
                  </div>
                </form>

                {inquiries.length > 0 && (
                  <div style={{ display: "grid", gap: 8, marginTop: 18 }}>
                    <strong style={{ fontSize: 13, color: "#8b949e" }}>Recent Inquiries</strong>
                    {inquiries.slice(0, 4).map((inq) => (
                      <div className="gh-issue-comment" key={inq._id}>
                        <strong>{inq.subject}</strong>{" "}
                        <span style={{ color: "#8b949e" }}>
                          opened by {inq.sender_name} ({inq.role_context})
                        </span>
                        <div style={{ color: "#c9d1d9", marginTop: 3 }}>{inq.body}</div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </section>
          )}
        </main>
      </div>

      <footer className="gh-footer">
        <span>
          © {profile.name} ({profile.username}) • MERN Stack Developer Profile
        </span>
        <span>{healthOk ? "● MongoDB + Express + React Online" : "○ Offline"}</span>
      </footer>

      {/* Repository / Resume Detail Modal */}
      {selectedModal && (
        <div className="gh-modal-overlay" onClick={() => setSelectedModal(null)}>
          <div className="gh-modal" onClick={(e) => e.stopPropagation()}>
            <div className="gh-repo-top">
              <div>
                <span className="gh-mono" style={{ color: "#8b949e" }}>
                  {selectedModal.type === "project"
                    ? `${profile.username} / ${selectedModal.data.repo_name}`
                    : `${profile.username} / RESUME.md`}
                </span>
                <h2 style={{ fontSize: 20, marginTop: 4 }}>
                  {selectedModal.type === "project"
                    ? selectedModal.data.title
                    : profile.name}
                </h2>
              </div>
              <button className="gh-btn sm" onClick={() => setSelectedModal(null)}>
                ✕ Close
              </button>
            </div>

            {selectedModal.type === "project" ? (
              <>
                <p style={{ color: "#c9d1d9" }}>{selectedModal.data.summary}</p>
                <div className="gh-topic-row" style={{ marginTop: 0 }}>
                  {selectedModal.data.tech_stack.map((t) => (
                    <span className="gh-topic" key={t}>
                      {t}
                    </span>
                  ))}
                </div>
                <ul style={{ paddingLeft: 18, display: "grid", gap: 6, color: "#c9d1d9" }}>
                  {selectedModal.data.highlights.map((h) => (
                    <li key={h}>{h}</li>
                  ))}
                </ul>
                <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
                  {selectedModal.data.live_url && (
                    <a
                      href={selectedModal.data.live_url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="gh-btn primary"
                    >
                      Open Live Deployment ↗
                    </a>
                  )}
                  <button
                    className={`gh-btn ${
                      starredSlugs.includes(selectedModal.data.slug) ? "starred" : ""
                    }`}
                    onClick={() => toggleStar(selectedModal.data.slug)}
                  >
                    {starredSlugs.includes(selectedModal.data.slug) ? "★ Starred" : "☆ Star"} (
                    {selectedModal.data.stars_count})
                  </button>
                </div>
              </>
            ) : (
              <>
                <p style={{ color: "#c9d1d9" }}>{profile.summary}</p>
                <div style={{ fontSize: 13, color: "#8b949e" }}>
                  {profile.emails.join(" • ")} • {profile.phone} • {profile.location}
                </div>
                <h3>Projects</h3>
                <ul style={{ paddingLeft: 18, display: "grid", gap: 6, color: "#c9d1d9" }}>
                  {catalog.projects.map((p) => (
                    <li key={p.slug}>
                      <strong>{p.title}</strong> ({p.period})
                      {p.live_url ? ` — ${p.live_url}` : ""}
                    </li>
                  ))}
                </ul>
                <h3>Experience, Education &amp; Certifications</h3>
                <ul style={{ paddingLeft: 18, display: "grid", gap: 6, color: "#c9d1d9" }}>
                  {catalog.experiences.map((ex) => (
                    <li key={ex.slug}>
                      <strong>{ex.title}</strong> — {ex.organization} ({ex.period})
                    </li>
                  ))}
                </ul>
                <h3>Achievements</h3>
                <ul style={{ paddingLeft: 18, display: "grid", gap: 6, color: "#c9d1d9" }}>
                  {catalog.awards.map((aw) => (
                    <li key={aw.title}>
                      <strong>{aw.title}</strong> — {aw.college} ({aw.address})
                    </li>
                  ))}
                </ul>
              </>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
