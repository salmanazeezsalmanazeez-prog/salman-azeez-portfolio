// All portfolio content lives here. Edit this file to customize the site.
// Only facts from the resume and LinkedIn profile are used. No invented metrics.

export const profile = {
  name: "Salman Azeez",
  title: "UI/UX Designer",
  headline: "I design clear, user-centered mobile and web experiences in Figma.",
  intro:
    "From user flows and wireframes to high-fidelity, interactive prototypes.",
  location: "Kottarakkara, Kollam, Kerala, India",
  email: "salmanazeezsalmanazeez@gmail.com",
  phone: "+91 79027 32618",
  links: {
    behance: "https://www.behance.net/salmanazeez3",
    linkedin: "https://www.linkedin.com/in/salman-azeez-a8508521a/",
  },
  languages: ["Malayalam", "English", "Tamil"],
};

export const about = [
  "I'm a UI/UX designer who completed the UI/UX Design Course at HACA Design School in 2026. I design mobile and web interfaces in Figma, using Auto Layout, components and variants to keep screens consistent and flows clear.",
  "My work covers user flows, wireframes, high-fidelity screens and interactive prototypes. NestHome and Navora are two concept projects where I designed full app flows.",
];

export const projects = [
  {
    name: "NestHome",
    type: "Real Estate Discovery App",
    problem: "Finding a home means exploring many listings, comparing details and deciding with confidence.",
    solution:
      "A property discovery experience where users search, filter, review property details and book site visits. An AI agent works as a personal real estate assistant that understands requirements in natural language.",
    contribution: [
      "Designed screens for onboarding, authentication, home, search, filters, property details, site-visit booking, chat, profile and settings.",
      "Built consistent layouts, typography, reusable components and interaction patterns across the app.",
      "Designed the AI agent: it asks follow-up questions, confirms the search, and matches properties with match percentages.",
      "Designed AI screens for match explanations, property comparison with refinement prompts, budget analysis, pros and cons, and final recommendations.",
      "Designed personalized \"Picked for you\" recommendations and recent AI searches, with site-visit booking from property and recommendation screens.",
    ],
    tools: ["Figma", "Auto Layout", "Components", "Interaction design"],
    outcome: "A complete high-fidelity concept covering the full journey from first search to booking a site visit.",
    link: "https://www.behance.net/salmanazeez3",
  },
  {
    name: "Navora",
    type: "Incident Reporting and Community App",
    problem: "Community members need a simple way to report local incidents and see what is happening around them.",
    solution:
      "A mobile app concept for reporting and discovering local incidents, centered on a map-based view.",
    contribution: [
      "Created high-fidelity interfaces for incident reporting, map-based discovery, search, filters, notifications and incident details.",
      "Used Figma Auto Layout, components, variants and interaction design principles to build consistent screens and clear user flows.",
    ],
    tools: ["Figma", "Auto Layout", "Components", "Variants"],
    outcome: "A consistent, high-fidelity mobile concept, featured on my LinkedIn profile.",
    link: "https://www.behance.net/salmanazeez3",
  },
];

export const experience = [
  {
    role: "UI/UX Design Course",
    company: "HACA Design School",
    period: "2026 · 3 months",
    points: [
      "Designed NestHome, an AI-assisted real estate discovery app concept, in Figma.",
      "Designed Navora, a map-based incident reporting app concept.",
      "Used Auto Layout, components and variants to keep screens consistent.",
    ],
  },
];

export const skills = [
  { group: "Design", items: ["UI/UX Design", "User-Centered Design", "Visual Design", "Responsive Design", "Design Systems"] },
  { group: "Research & Flows", items: ["User Research", "User Flows", "Wireframing"] },
  { group: "Prototyping", items: ["Prototyping", "Interaction Design"] },
  { group: "Tools", items: ["Figma (Auto Layout, Components, Variants)", "Adobe XD", "Photoshop"] },
];

export const education = [
  { title: "UI/UX Design Course", place: "HACA Design School", period: "2026 · 3 months" },
  { title: "BBA, Human Resources", place: "Mater Dei CMI College, University of Kerala", period: "2019 – 2022" },
];