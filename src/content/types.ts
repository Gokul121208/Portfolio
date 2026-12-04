export type Accent = "accent" | "accent2" | "accent3";
export type Project = {
  slug: string;
  name: string;
  tagline: string;
  summary: string;
  services: string[];
  ongoing?: boolean;
  video?: string;
  poster?: string;
  portrait?: boolean;
  noLink?: boolean;
  accent: Accent;
};
export type Service = {
  id: string;
  title: string;
  blurb: string;
  details: { label?: string; text: string }[];
};
export type Role = { company: string; title: string; duration?: string; points: string[] };
export type Testimonial = { name: string; role: string; quote: string; project: string };
