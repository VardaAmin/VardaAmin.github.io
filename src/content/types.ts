/** A string, or a clearly marked placeholder that still needs a real value. */
export type Placeholder = { placeholder: true; hint: string };
export type Text = string | Placeholder;

export const placeholder = (hint: string): Placeholder => ({ placeholder: true, hint });
export const isPlaceholder = (t: Text): t is Placeholder =>
  typeof t === "object" && t !== null && "placeholder" in t;

export type Status = "In development" | "Ongoing research" | "Completed" | "Coursework";

/** An image or short looping video from the project, with a caption. Paths are relative to /public. */
export type Figure = {
  src: string;
  alt: string;
  caption: string;
  width: number;
  height: number;
  /** For a video: the mp4 path; `src` is then used as the poster image. */
  video?: string;
};

export type Project = {
  slug: string;
  title: string;
  /** One-line summary for cards and lists. */
  summary: string;
  domain: string;
  context: string;
  period: string;
  status: Status;
  /** Featured projects get a dedicated case-study page at /work/[slug]. */
  featured?: boolean;
  /** Key facts shown as large figures. Only real, verified numbers. */
  facts?: { value: string; label: string }[];
  /** Main image or video for cards and the top of the case study. */
  cover?: Figure;
  /** Further figures shown in the case study. */
  gallery?: Figure[];
  problem: string[];
  approach: string[];
  technologies: string[];
  contributions: string[];
  decisions: { title: string; body: string }[];
  outcome: string[];
  links?: { label: string; href: string }[];
  /** Optional note shown at the top of the case study (e.g. confidentiality). */
  note?: string;
};

export type ProjectIndexEntry = {
  title: string;
  domain: string;
  description: string;
  tools: string[];
  status: Status;
  href?: string;
};
