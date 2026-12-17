/**
 * Personal details used across the site.
 *
 * Anything wrapped in `placeholder(...)` is rendered with a dashed outline and a
 * "placeholder" label so it is easy to spot. Replace it with plain text when ready.
 */

export const profile = {
  name: "Warda Amin",
  role: "Electrical Engineering",
  university: "University of Central Punjab (UCP)",
  universityShort: "UCP",
  location: "Lahore, Pakistan",
  degree: "BSc Electrical Engineering",
  graduation: "June 2027",
  cgpa: "3.92",
  cgpaScale: "4.00",
  /** Square-ish portrait in /public. Set to null to hide it. */
  portrait: "/images/portrait.jpg" as string | null,

  /** Shown under the name in the hero. */
  intro:
    "Final-year Electrical Engineering student at the University of Central Punjab. My work spans digital hardware design, system-level electronics and wearable sensing, and I am preparing for graduate research in low-power, reliable electronics for on-body sensing and processing.",

  /** Engineering philosophy, set in the serif face. */
  philosophy:
    "Understand the mechanism, then build the system. I care about what happens between the instruction and the transistor, the sensor and the decision.",

  /** Short status lines shown at the foot of the hero. */
  now: [
    { label: "Research internship", value: "Wearable sensing and biosignal processing, 10x Engineers" },
    { label: "Final year project", value: "Autonomous four-way pallet shuttle, sponsored by Sky Power Limited" },
    { label: "Looking for", value: "Research internships and funded graduate study" },
  ],

  contact: {
    email: "wardaamin895@gmail.com",
    linkedin: "https://www.linkedin.com/in/warda-amin-a3a952380",
    linkedinLabel: "in/warda-amin",
    github: "https://github.com/VardaAmin",
    githubLabel: "VardaAmin",
    /** CV in /public. */
    cvPath: "/Warda_Amin_CV.pdf",
    cvAvailable: true,
  },

  /** Used for canonical URLs, sitemap and social previews. Update after deploying. */
  siteUrl: "https://vardaamin.github.io",
} as const;

export const education = [
  {
    degree: "BSc Electrical Engineering",
    school: "University of Central Punjab, Lahore",
    period: "2023 – June 2027 (expected)",
    detail: "CGPA 3.92 / 4.00 · 100% merit scholarship",
  },
  {
    degree: "FSc Pre-Engineering",
    school: "Punjab Group of Colleges, Lahore",
    period: "2023",
    detail: "965 / 1100 (88%) · 100% merit scholarship",
  },
  {
    degree: "Matriculation (Biology)",
    school: "Punjab Group of Colleges, Lahore",
    period: "2021",
    detail: "965 / 1100 (88%)",
  },
];

/** Courses completed with grade A. */
export const courses = [
  "Electronic Devices and Circuits (+ Lab)",
  "Digital Logic Design (+ Lab)",
  "Signals and Systems (+ Lab)",
  "Microprocessor-Based Systems",
  "Linear Circuit Analysis",
  "Electrical Network Analysis",
  "Electromagnetic Field Theory",
  "Communication Systems",
  "Linear Control Systems",
  "Machine Learning and AI",
  "Numerical Analysis",
];

export const honors = [
  { title: "100% Merit Scholarship", detail: "BSc Electrical Engineering, UCP, 2023 – 2027" },
  { title: "100% Merit Scholarship", detail: "FSc Pre-Engineering, Punjab Group of Colleges" },
  { title: "Industry sponsorship of final year project", detail: "Sky Power Limited" },
  { title: "National Engineering Robotics Contest (NERC)", detail: "Team member, race-ready robotic vehicle, NUST" },
  { title: "IT Automation with Python", detail: "Certificate, Coursera" },
];
