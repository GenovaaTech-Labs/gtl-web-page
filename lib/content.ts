/**
 * All the editable text for the home page lives here.
 * Change wording, add/remove items, or fill in the optional fields — no other file needs to change.
 * `icon` values are keys of ICONS in components/Icon.tsx.
 */

import type { IconName } from "@/components/Icon";

// ---------------------------------------------------------------------------
// Hero stats. Use a number followed by an optional suffix: "50+", "100%".
// ---------------------------------------------------------------------------
export const STATS = [
  { value: "50+", label: "Projects Delivered" },
  { value: "100+", label: "Students Trained" },
  { value: "100%", label: "Practical Learning" },
];

// ---------------------------------------------------------------------------
// "Who we work with" – the two audiences.
// ---------------------------------------------------------------------------
export const AUDIENCES: {
  icon: IconName;
  eyebrow: string;
  title: string;
  points: string[];
  cta: { label: string; href: string };
}[] = [
  {
    icon: "building",
    eyebrow: "For Companies & Startups",
    title: "Turn your idea into a working product",
    points: [
      "Embedded R&D and product development",
      "Firmware, hardware, IoT and Edge AI",
      "Technical consultancy and design reviews",
    ],
    cta: { label: "Explore R&D", href: "#rnd" },
  },
  {
    icon: "graduation",
    eyebrow: "For Students",
    title: "Learn by building real projects",
    points: [
      "3 & 6-month online internships with verified certificate",
      "Mini & major projects, including AI",
      "Mentorship from industry engineers",
    ],
    cta: { label: "View Internships", href: "#internships" },
  },
];

// ---------------------------------------------------------------------------
// Embedded R&D & product development
// ---------------------------------------------------------------------------
export const RND = [
  {
    icon: "code",
    title: "Embedded Firmware",
    desc: "Bare-metal and RTOS firmware, device drivers and communication protocols.",
  },
  {
    icon: "circuit",
    title: "Custom Hardware",
    desc: "Schematic design, component selection and PCB prototypes for your product.",
  },
  {
    icon: "wifi",
    title: "IoT Product Design",
    desc: "Connected devices with sensors, wireless connectivity and cloud dashboards.",
  },
  {
    icon: "brain",
    title: "Edge AI Solutions",
    desc: "Machine-learning models optimised to run on low-power embedded hardware.",
  },
  {
    icon: "flask",
    title: "Prototyping & PoC",
    desc: "Fast proof-of-concepts to validate your idea before you invest in production.",
  },
  {
    icon: "gauge",
    title: "System Optimization",
    desc: "Improving power, memory footprint and real-time performance of existing products.",
  },
] satisfies { icon: IconName; title: string; desc: string }[];

export const PROCESS = [
  {
    title: "Idea",
    desc: "Understanding the problem and defining the embedded system architecture.",
  },
  {
    title: "Prototype",
    desc: "Developing firmware, hardware interfaces, and initial IoT connectivity.",
  },
  {
    title: "Product",
    desc: "Optimizing firmware, integrating sensors, and implementing edge intelligence.",
  },
  {
    title: "Deployment",
    desc: "Testing, validation, and deploying the system into real-world applications.",
  },
];

export const TECH_STACK = [
  "ESP32",
  "STM32",
  "Embedded Linux",
  "FreeRTOS",
  "Edge AI",
  "IoT Systems",
  "C Programming",
  "C++",
  "Python",
  "TensorFlow Lite",
  "Raspberry Pi",
  "FPGA",
];

// ---------------------------------------------------------------------------
// Consultancy
// ---------------------------------------------------------------------------
export const CONSULTANCY = [
  {
    icon: "search",
    title: "Architecture & Design Review",
    desc: "An expert second look at your system design before it becomes expensive to change.",
  },
  {
    icon: "package",
    title: "Component Selection & BOM",
    desc: "Choosing the right MCUs, sensors and modules for cost, availability and performance.",
  },
  {
    icon: "lightbulb",
    title: "Feasibility Studies",
    desc: "Find out what is technically possible, and how, before you commit budget.",
  },
  {
    icon: "wrench",
    title: "Debugging & Project Rescue",
    desc: "Stuck firmware, unstable hardware or missed deadlines – we help get it back on track.",
  },
  {
    icon: "presentation",
    title: "Team Training & Workshops",
    desc: "Hands-on sessions that upskill your engineering team on embedded and IoT.",
  },
  {
    icon: "messages",
    title: "Ongoing Technical Support",
    desc: "A dependable embedded team on call, without hiring full-time.",
  },
] satisfies { icon: IconName; title: string; desc: string }[];

export const ENGAGEMENT_MODELS = ["Per project", "Hourly consulting", "Monthly retainer"];

// ---------------------------------------------------------------------------
// Internships (paid, online, verified certificate)
// ---------------------------------------------------------------------------
export const INTERNSHIP_PLANS: {
  duration: string;
  name: string;
  tagline: string;
  highlight?: boolean;
  features: string[];
}[] = [
  {
    duration: "3 Months",
    name: "Foundation Internship",
    tagline: "Build strong fundamentals and complete a guided project.",
    features: [
      "Choose one technology track",
      "Live online sessions with mentors",
      "Hands-on assignments every week",
      "Guided mini project",
      "Verified internship certificate",
    ],
  },
  {
    duration: "6 Months",
    name: "Advanced Internship",
    tagline: "Go deep and build an industry-grade project for your portfolio.",
    highlight: true,
    features: [
      "Everything in the 3-month program",
      "Advanced topics across multiple tracks",
      "Industry-grade major project",
      "1-on-1 mentor reviews",
      "Verified internship certificate",
      "Portfolio and interview preparation",
    ],
  },
];

export const INTERNSHIP_TRACKS: { icon: IconName; title: string }[] = [
  { icon: "code", title: "Embedded C & Microcontrollers" },
  { icon: "wifi", title: "IoT System Design" },
  { icon: "brain", title: "Embedded AI / TinyML" },
  { icon: "laptop", title: "Embedded Linux" },
  { icon: "cpu", title: "RTOS Development" },
  { icon: "circuit", title: "FPGA Development" },
];

export const INTERNSHIP_STEPS = [
  { title: "Apply", desc: "Fill in the short application form." },
  { title: "Connect", desc: "A quick call to pick your track and duration." },
  { title: "Onboard", desc: "Join your batch online and meet your mentor." },
  { title: "Build", desc: "Learn, complete assignments and build your project." },
  { title: "Get Certified", desc: "Receive your verified internship certificate." },
];

// ---------------------------------------------------------------------------
// Mini & major projects
// ---------------------------------------------------------------------------
export const PROJECT_TYPES = [
  {
    icon: "rocket",
    title: "Mini Projects",
    for: "2nd & 3rd year students",
    points: ["Short, guided builds", "Hardware + firmware", "Portfolio-ready results"],
  },
  {
    icon: "award",
    title: "Major Projects",
    for: "Final-year students",
    points: ["End-to-end project build", "Mentorship from start to demo", "Report and presentation support"],
  },
] satisfies { icon: IconName; title: string; for: string; points: string[] }[];

export const PROJECT_INCLUDES: { icon: IconName; label: string }[] = [
  { icon: "cpu", label: "Working hardware" },
  { icon: "code", label: "Complete source code" },
  { icon: "file", label: "Project report" },
  { icon: "presentation", label: "Presentation slides" },
  { icon: "users", label: "Demo & viva support" },
];

export const AI_PROJECT_IDEAS = [
  "Face recognition attendance",
  "Driver drowsiness detection",
  "Plant disease detection",
  "Voice-controlled automation",
  "Gesture recognition",
  "Smart surveillance with object detection",
];

// ---------------------------------------------------------------------------
// Project portfolio. `category` must be one of PROJECT_CATEGORIES.
// ---------------------------------------------------------------------------
export const PROJECT_CATEGORIES = [
  "AI & Edge AI",
  "Smart Home & Security",
  "Health & Safety",
  "Smart City & Industry",
] as const;

export type ProjectCategory = (typeof PROJECT_CATEGORIES)[number];

export const PROJECTS: { title: string; category: ProjectCategory; desc: string }[] = [
  {
    title: "AI-Powered Surveillance Camera",
    category: "AI & Edge AI",
    desc: "Camera that detects people and events on-device and sends alerts.",
  },
  {
    title: "Driver Monitoring System",
    category: "AI & Edge AI",
    desc: "Vision-based drowsiness and distraction detection for drivers.",
  },
  {
    title: "AI-Powered Personal Assistant",
    category: "AI & Edge AI",
    desc: "Voice-driven assistant running intelligence on embedded hardware.",
  },
  {
    title: "Smart Home Automation",
    category: "Smart Home & Security",
    desc: "Remote monitoring and control of home appliances from a mobile app.",
  },
  {
    title: "Wearable Health Monitor",
    category: "Health & Safety",
    desc: "Wearable that tracks vital signs and shares readings wirelessly.",
  },
  {
    title: "Smart Agriculture System",
    category: "Smart City & Industry",
    desc: "Soil and climate sensing to automate irrigation and monitor crops.",
  },
  {
    title: "Industrial IoT Platform",
    category: "Smart City & Industry",
    desc: "Machine data collection and dashboards for industrial monitoring.",
  },
  {
    title: "Alcohol Detection Device",
    category: "Health & Safety",
    desc: "Breath-alcohol sensing device for safety and access control.",
  },
  {
    title: "Smart Energy Meter",
    category: "Smart City & Industry",
    desc: "Real-time energy consumption monitoring with remote reporting.",
  },
  {
    title: "Smart Parking Solution",
    category: "Smart City & Industry",
    desc: "Parking-slot occupancy detection with live availability updates.",
  },
  {
    title: "Home Security System",
    category: "Smart Home & Security",
    desc: "Intrusion detection with instant notifications to your phone.",
  },
  {
    title: "Smart Waste Management",
    category: "Smart City & Industry",
    desc: "Bin fill-level monitoring to optimise waste collection routes.",
  },
];

// ---------------------------------------------------------------------------
// Short training courses (shown inside the Internships section).
// The titles also populate the course dropdown on the /contact form.
// ---------------------------------------------------------------------------
export const TRAINING: {
  title: string;
  /** "course" = short course, "project" = student project program */
  kind: "course" | "project";
  level: string;
}[] = [
  { title: "C Programming", kind: "course", level: "Beginner" },
  { title: "C++ Programming", kind: "course", level: "Beginner – Intermediate" },
  { title: "Embedded Linux", kind: "course", level: "Intermediate" },
  { title: "RTOS Development", kind: "course", level: "Intermediate" },
  { title: "Embedded AI Programming", kind: "course", level: "Intermediate" },
  { title: "IoT System Design", kind: "course", level: "Beginner – Intermediate" },
  { title: "FPGA Development", kind: "course", level: "Intermediate" },
  { title: "Mini Projects", kind: "project", level: "All levels" },
  { title: "Major Projects", kind: "project", level: "Final-year students" },
];

// ---------------------------------------------------------------------------
// Client reviews. Add a new object to show another review; the grid adapts.
// `highlights` are short phrases from the review, shown as tags.
// ---------------------------------------------------------------------------
export const REVIEWS: { name: string; project?: string; text: string; highlights: string[] }[] = [
  {
    name: "Kiran J.",
    text:
      "We had a good experience with GenovaaTech Labs. You understood our project requirements and completed the work as expected. The project is working well and we are happy with the final output. You were supportive and cooperative throughout the process and helped us whenever needed. Overall, we are satisfied with your work and really appreciate your efforts in helping us complete our project. Thank you GenovaaTech Labs for your support.",
    highlights: ["Requirements understood", "Delivered as expected", "Support throughout"],
  },
  {
    name: "Prajnavi C.",
    project: "FMCW Radar",
    text:
      "We had a wonderful experience working with GenovaaTech Labs. Your team demonstrated a good understanding of our project requirements and provided the right guidance throughout the development process. We really appreciate your timely response, technical support, and commitment to completing the project successfully. Whenever we needed any information or clarification, your team was always available to help us. The overall process was smooth, and the final output met our expectations. Thank you, GenovaaTech Labs, for your excellent support, cooperation, and dedication. We truly appreciate your efforts.",
    highlights: ["Right guidance throughout", "Timely technical support", "Met our expectations"],
  },
];

// ---------------------------------------------------------------------------
// Why choose us
// ---------------------------------------------------------------------------
export const WHY_US = [
  {
    icon: "wrench",
    title: "Real Industry Work",
    desc: "Students and clients benefit from the same R&D team that builds real products.",
  },
  {
    icon: "users",
    title: "Expert Mentorship",
    desc: "Learn directly from experienced engineers with industry exposure.",
  },
  {
    icon: "badge",
    title: "Verified Certification",
    desc: "Every internship ends with a verified certificate you can share with employers.",
  },
  {
    icon: "handshake",
    title: "End-to-End Support",
    desc: "From idea to deployment – or from first class to final demo – we're with you.",
  },
] satisfies { icon: IconName; title: string; desc: string }[];

// ---------------------------------------------------------------------------
// FAQ
// ---------------------------------------------------------------------------
export const FAQ = [
  {
    q: "Are the internships online?",
    a: "Yes. Sessions, mentoring and project reviews all happen online, so you can join from anywhere.",
  },
  {
    q: "Is this a paid internship?",
    a: "Yes, it is a paid program for students. Contact us on WhatsApp or call for the current fee and batch dates.",
  },
  {
    q: "Will I get a certificate?",
    a: "Yes. On successful completion you receive a verified internship certificate from GenovaaTech Labs.",
  },
  {
    q: "What is the difference between the 3-month and 6-month internship?",
    a: "The 3-month program builds strong fundamentals with a guided mini project. The 6-month program goes deeper and includes an industry-grade major project with 1-on-1 mentor reviews.",
  },
  {
    q: "Can I do my final-year (major) project with you?",
    a: "Yes. We guide you end-to-end – idea, hardware, code, report, presentation and demo – including AI-based projects.",
  },
  {
    q: "Do you work with companies on product development?",
    a: "Yes. We take on embedded R&D, IoT and Edge AI product development, and offer consultancy on a per-project, hourly or retainer basis.",
  },
];
