import { Award, Experience, Profile, Project, Skill } from "./models.js";

export const PROFILE_SEED = {
  key: "primary",
  username: "Ricky27333",
  name: "Konduri Sumiyonu",
  headline: "ECE Undergrad (2028) • AIoT, Embedded Systems & MERN Full-Stack",
  emails: ["rickt2733@gmail.com", "sumiyonukonduri@gmail.com"],
  phone: "8008370274",
  location: "Ongole, Prakasam, Andhra Pradesh",
  institution: "QIS College of Engineering and Technology, Vengamukkapalem, Pondur Rd, Ongole, AP 523272",
  summary:
    "ECE student at QIS College of Engineering and Technology, graduating in 2028, with hands-on experience in fiber-optic networking, embedded systems, web development, and IoT applications. Completed internships as a Splicer/Technician at Pioneer Online and in Web Development, gaining practical technical experience. Developed projects in AIoT-Based Smart Vertical Farming, Skin Cancer Detection (ML), Indoor Air Quality Monitoring, and Anchor Cafe.",
  github_url: "https://github.com/Ricky27333",
  linkedin_url: "https://www.linkedin.com/in/sumiyon-konduri",
  bytexl_url: "https://app.bytexl.ai/@kondurisumiyonu",
  hackerrank_url: "https://www.hackerrank.com/profile/ricky27333",
};

export const PROJECTS_SEED = [
  {
    slug: "aiot-vertical-farming",
    repo_name: "agrinex-aiot-vertical-farming",
    title: "AIoT Vertical Farming (AgriNeX)",
    subtitle: "Multi-Soil Pole + AI & ML Crop Intelligence",
    category: "AIoT & ML",
    period: "Feb 2026 – Sep 2026",
    primary_lang: "JavaScript / MERN",
    lang_color: "#f1e05a",
    stars_count: 14,
    tech_stack: ["MERN Stack", "AI", "IoT", "Machine Learning", "Image Processing", "Embedded"],
    live_url: "https://agrinex.vercel.app/",
    summary:
      "AIoT-driven smart vertical farming system integrating AI, IoT, machine learning, and image processing on a space-efficient multi-soil vertical pole.",
    highlights: [
      "Structured a multi-soil arrangement on a single vertical pole to support space-efficient cultivation and automated crop/resource monitoring.",
      "Designed an AIoT-driven smart vertical farming concept integrating AI, IoT, and machine learning for intelligent crop monitoring and automated resource management.",
    ],
    sort_order: 1,
  },
  {
    slug: "skin-cancer-detection",
    repo_name: "skin-cancer-detection-ml",
    title: "Skin Cancer Detection (ML Model)",
    subtitle: "Machine Learning • Hugging Face Spaces",
    category: "AIoT & ML",
    period: "ML Project",
    primary_lang: "Python",
    lang_color: "#3572A5",
    stars_count: 11,
    tech_stack: ["Python", "Machine Learning", "Image Processing", "Hugging Face"],
    live_url: "https://huggingface.co/spaces/sumiyon/SkinCancerDetection123456789",
    summary:
      "Machine learning image-classification model built for skin cancer detection and deployed live on Hugging Face Spaces.",
    highlights: [
      "Built and trained a machine learning skin lesion detection model with Python and image processing.",
      "Deployed the live inference demo on Hugging Face Spaces for real-time testing.",
    ],
    sort_order: 2,
  },
  {
    slug: "indoor-air-quality-monitoring",
    repo_name: "indoor-air-quality-iot",
    title: "Indoor Air Quality Monitoring",
    subtitle: "Hardware Telemetry • Sensor Integration",
    category: "IoT & Hardware",
    period: "IoT Build",
    primary_lang: "Embedded C",
    lang_color: "#555555",
    stars_count: 9,
    tech_stack: ["IoT", "Sensors", "Embedded C", "Hardware Interfacing"],
    live_url: "",
    summary:
      "Real-time indoor environmental monitoring build showcasing hardware interfacing, sensor integration, and automated air quality alerts.",
    highlights: [
      "Engineered reliable hardware interfacing and sensor integration for indoor air quality tracking.",
      "Built automated sensor reading loops and threshold monitoring for environmental awareness.",
    ],
    sort_order: 3,
  },
  {
    slug: "freelance-cafe-website",
    repo_name: "anchor-cafe-website",
    title: "Anchor Cafe (Freelance Cafe Website)",
    subtitle: "Client Web Delivery • Live on Render",
    category: "Web & Full-Stack",
    period: "Freelance",
    primary_lang: "HTML / CSS",
    lang_color: "#e34c26",
    stars_count: 8,
    tech_stack: ["HTML", "CSS", "Web Development"],
    live_url: "https://anchor-cafe-google-one.onrender.com/",
    summary:
      "Custom responsive cafe website (Anchor Cafe) designed and delivered during freelance web development work.",
    highlights: [
      "Translated client requirements into a clean, responsive web presence for Anchor Cafe.",
      "Crafted semantic HTML and CSS layouts tailored for cafe visitors and online orders.",
    ],
    sort_order: 4,
  },
];

export const SKILLS_SEED = [
  {
    name: "Python",
    category: "Core Languages",
    verified_on: "Verified on byteXL",
    tagline: "Backend APIs, Scripting & ML",
    description: "Verified on byteXL. Used across backend APIs, automation, and ML workflows.",
    level: 92,
    sort_order: 1,
  },
  {
    name: "C & C++",
    category: "Core Languages",
    verified_on: "Verified on byteXL",
    tagline: "Algorithms & Systems Foundations",
    description: "Verified on byteXL. Strong foundation in structured programming, pointers, and algorithms.",
    level: 88,
    sort_order: 2,
  },
  {
    name: "Embedded C & Arduino",
    category: "IoT & Hardware",
    verified_on: "Hardware Projects",
    tagline: "Microcontrollers & Sensors",
    description: "Hands-on hardware interfacing, microcontroller control, and IoT sensor integration.",
    level: 86,
    sort_order: 3,
  },
  {
    name: "DBMS & MySQL",
    category: "Web & Data",
    verified_on: "Verified on byteXL",
    tagline: "Relational Schemas & SQL",
    description: "Verified on byteXL. Relational database design, SQL querying, and persistent storage.",
    level: 85,
    sort_order: 4,
  },
  {
    name: "Machine Learning & Image Processing",
    category: "AI & Signal",
    verified_on: "AICTE EduSkills & Projects",
    tagline: "Crop Health & Skin Lesion Models",
    description: "Applied ML and image processing in Skin Cancer Detection and AIoT Vertical Farming.",
    level: 84,
    sort_order: 5,
  },
  {
    name: "MERN Stack, HTML & CSS",
    category: "Web & Data",
    verified_on: "Internships & Projects",
    tagline: "MongoDB, Express, React, Node.js",
    description: "Full-stack web development across AgriNeX, Anchor Cafe, and this GitHub-styled MERN portfolio.",
    level: 87,
    sort_order: 6,
  },
  {
    name: "Fiber-Optic Networking",
    category: "IoT & Hardware",
    verified_on: "Pioneer Online",
    tagline: "Splicing & Field Diagnostics",
    description: "Practical field experience as Splicer/Technician at Pioneer Online in Secunderabad.",
    level: 85,
    sort_order: 7,
  },
  {
    name: "Aptitude & Problem Solving",
    category: "Core Languages",
    verified_on: "Verified on byteXL",
    tagline: "Quantitative & Logical Reasoning",
    description: "Verified quantitative and analytical aptitude on byteXL.",
    level: 87,
    sort_order: 8,
  },
];

export const EXPERIENCES_SEED = [
  {
    slug: "pioneer-online-splicer",
    title: "Splicer / Technician",
    organization: "Pioneer Online",
    kind: "Experience",
    period: "Jun 2024 – Nov 2024",
    location: "Secunderabad, Telangana",
    badge: "INTERNSHIP",
    description: "Hands-on fiber-optic networking internship gaining practical technical and field diagnostics experience.",
    highlights: [
      "Performed practical fiber-optic splicing and technician field tasks.",
      "Built real-world operational discipline in telecom/network infrastructure.",
    ],
    sort_order: 1,
  },
  {
    slug: "web-dev-internship",
    title: "Web Development Internship & Freelance",
    organization: "Web Development",
    kind: "Experience",
    period: "Internship & Freelance",
    location: "India",
    badge: "WEB DEV",
    description: "Completed Web Development internship and delivered Anchor Cafe (Freelance Cafe Website).",
    highlights: [
      "Delivered responsive HTML/CSS frontend builds.",
      "Applied practical web development workflows from design to deployment.",
    ],
    sort_order: 2,
  },
  {
    slug: "qis-btech-ece",
    title: "B.Tech — Electronics & Communication Engineering",
    organization: "QIS College of Engineering and Technology",
    kind: "Education",
    period: "Jul 2025 – Jun 2028",
    location: "Vengamukkapalem, Pondur Rd, Ongole, Prakasam, AP 523272",
    badge: "GPA 7.1",
    description: "Pursuing B.Tech in ECE (Class of 2028) at QIS College of Engineering and Technology, Ongole.",
    highlights: [
      "Current GPA: 7.1",
      "Address: Vengamukkapalem, Pondur Rd, Ongole, Prakasam, Andhra Pradesh 523272",
    ],
    sort_order: 3,
  },
  {
    slug: "amrita-sai-diploma-ece",
    title: "Diploma — Electronics & Communication Engineering",
    organization: "Amrita Sai Institute of Science and Technology",
    kind: "Education",
    period: "Jul 2022 – Apr 2025",
    location: "Gani Atkuru Rd, Bathinapadu, Andhra Pradesh 521180",
    badge: "GRADE 8",
    description: "Completed ECE Diploma with a grade of 8, establishing strong hardware and embedded foundations.",
    highlights: ["Grade: 8", "Address: Gani Atkuru Rd, Bathinapadu, Andhra Pradesh 521180"],
    sort_order: 4,
  },
  {
    slug: "aicte-aiml-internship",
    title: "AI-ML Virtual Internship",
    organization: "AICTE EduSkills (India Edu Program & Google for Developers)",
    kind: "Certification",
    period: "Jun 2026",
    location: "Virtual",
    badge: "CERTIFIED",
    description: "Completed AI-ML Virtual Internship supported by India Edu Program & Google for Developers.",
    highlights: ["Supported by Google for Developers & India Edu Program"],
    sort_order: 5,
  },
  {
    slug: "bytexl-biomedical-signal",
    title: "BioMedical Signal Processing",
    organization: "byteXL & IETE",
    kind: "Certification",
    period: "Apr 2026",
    location: "Certification",
    badge: "CERTIFIED",
    description: "Completed BioMedical Signal Processing coursework with byteXL and IETE.",
    highlights: ["Joint program by byteXL & The Institution of Electronics and Telecommunication Engineers"],
    sort_order: 6,
  },
];

export const AWARDS_SEED = [
  {
    title: "1st Prize — UDGHOSH",
    event_name: "UDGHOSH",
    college: "Chalapathi University",
    address: "Chalapathi Nagar, Lam, Guntur, Andhra Pradesh 522034",
    rank_label: "1ST PRIZE",
    year_label: "Winner",
    sort_order: 1,
  },
  {
    title: "1st Prize — VESHANA",
    event_name: "VESHANA",
    college: "Sasi Institute of Technology & Engineering",
    address: "Sasi College Rd, Kadakatla, Tadepalligudem, Andhra Pradesh 534101",
    rank_label: "1ST PRIZE",
    year_label: "Winner",
    sort_order: 2,
  },
  {
    title: "1st Prize — RISE FUSION 2026",
    event_name: "RISE FUSION 2026",
    college: "RISE Krishna Sai Prakasam Group of Institutions",
    address: "NH-16, Valluru, Ongole, Prakasam, Andhra Pradesh 523272",
    rank_label: "1ST PRIZE",
    year_label: "2026",
    sort_order: 3,
  },
  {
    title: "3rd Prize — QIS Project Theme Expo",
    event_name: "QIS Project Theme Expo",
    college: "QIS College of Engineering and Technology",
    address: "Vengamukkapalem, Pondur Rd, Ongole, Prakasam, Andhra Pradesh 523272",
    rank_label: "3RD PRIZE",
    year_label: "Expo",
    sort_order: 4,
  },
];

export async function seedDatabase() {
  await Profile.findOneAndUpdate(
    { key: "primary" },
    { $set: PROFILE_SEED },
    { upsert: true, new: true }
  );

  const activeProjectSlugs = PROJECTS_SEED.map((p) => p.slug);
  await Project.deleteMany({ slug: { $nin: activeProjectSlugs } });
  for (const p of PROJECTS_SEED) {
    const existing = await Project.findOne({ slug: p.slug }).lean();
    await Project.findOneAndUpdate(
      { slug: p.slug },
      {
        $set: {
          ...p,
          stars_count: existing ? existing.stars_count : p.stars_count,
        },
      },
      { upsert: true }
    );
  }

  const activeSkillNames = SKILLS_SEED.map((s) => s.name);
  await Skill.deleteMany({ name: { $nin: activeSkillNames } });
  for (const s of SKILLS_SEED) {
    await Skill.findOneAndUpdate({ name: s.name }, { $set: s }, { upsert: true });
  }

  const activeExpSlugs = EXPERIENCES_SEED.map((e) => e.slug);
  await Experience.deleteMany({ slug: { $nin: activeExpSlugs } });
  for (const e of EXPERIENCES_SEED) {
    await Experience.findOneAndUpdate({ slug: e.slug }, { $set: e }, { upsert: true });
  }

  const activeAwardTitles = AWARDS_SEED.map((a) => a.title);
  await Award.deleteMany({ title: { $nin: activeAwardTitles } });
  for (const a of AWARDS_SEED) {
    await Award.findOneAndUpdate({ title: a.title }, { $set: a }, { upsert: true });
  }
}
