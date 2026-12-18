import mongoose from "mongoose";

const profileSchema = new mongoose.Schema(
  {
    key: { type: String, required: true, unique: true, default: "primary" },
    username: { type: String, required: true, default: "Ricky27333" },
    name: { type: String, required: true },
    headline: { type: String, required: true },
    emails: [{ type: String, required: true }],
    phone: { type: String, required: true },
    location: { type: String, required: true },
    institution: { type: String, required: true },
    summary: { type: String, required: true },
    github_url: { type: String, required: true },
    linkedin_url: { type: String, required: true },
    bytexl_url: { type: String, required: true },
    hackerrank_url: { type: String, required: true },
  },
  { timestamps: true }
);

const projectSchema = new mongoose.Schema(
  {
    slug: { type: String, required: true, unique: true },
    repo_name: { type: String, required: true },
    title: { type: String, required: true },
    subtitle: { type: String, required: true },
    category: { type: String, required: true },
    period: { type: String, required: true },
    primary_lang: { type: String, required: true },
    lang_color: { type: String, required: true },
    stars_count: { type: Number, default: 0 },
    tech_stack: [{ type: String }],
    live_url: { type: String, default: "" },
    summary: { type: String, required: true },
    highlights: [{ type: String }],
    sort_order: { type: Number, default: 0 },
  },
  { timestamps: true }
);

const skillSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, unique: true },
    category: { type: String, required: true },
    verified_on: { type: String, default: "" },
    tagline: { type: String, required: true },
    description: { type: String, required: true },
    level: { type: Number, default: 85 },
    sort_order: { type: Number, default: 0 },
  },
  { timestamps: true }
);

const experienceSchema = new mongoose.Schema(
  {
    slug: { type: String, required: true, unique: true },
    title: { type: String, required: true },
    organization: { type: String, required: true },
    kind: { type: String, required: true },
    period: { type: String, required: true },
    location: { type: String, required: true },
    badge: { type: String, required: true },
    description: { type: String, required: true },
    highlights: [{ type: String }],
    sort_order: { type: Number, default: 0 },
  },
  { timestamps: true }
);

const awardSchema = new mongoose.Schema(
  {
    title: { type: String, required: true, unique: true },
    event_name: { type: String, required: true },
    college: { type: String, default: "" },
    address: { type: String, default: "" },
    rank_label: { type: String, required: true },
    year_label: { type: String, default: "Winner" },
    sort_order: { type: Number, default: 0 },
  },
  { timestamps: true }
);

const starlistSchema = new mongoose.Schema(
  {
    session_id: { type: String, required: true, unique: true },
    starred_slugs: [{ type: String }],
  },
  { timestamps: true }
);

const inquirySchema = new mongoose.Schema(
  {
    sender_name: { type: String, required: true },
    sender_email: { type: String, required: true },
    role_context: { type: String, default: "Recruiter" },
    subject: { type: String, required: true },
    body: { type: String, required: true },
    starred_repos: [{ type: String }],
  },
  { timestamps: true }
);

export const Profile = mongoose.model("Profile", profileSchema);
export const Project = mongoose.model("Project", projectSchema);
export const Skill = mongoose.model("Skill", skillSchema);
export const Experience = mongoose.model("Experience", experienceSchema);
export const Award = mongoose.model("Award", awardSchema);
export const Starlist = mongoose.model("Starlist", starlistSchema);
export const Inquiry = mongoose.model("Inquiry", inquirySchema);
