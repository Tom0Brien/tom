import { getCollection, type CollectionEntry } from "astro:content";

export const SITE = {
  name: "Tom O'Brien",
  title: "Tom O'Brien — Robotics",
  description:
    "Robotics PhD at the University of Newcastle. Humanoid locomotion, state estimation and model predictive control.",
  email: "thomas.obrien@uon.edu.au",
  github: "https://github.com/Tom0Brien",
  linkedin: "https://www.linkedin.com/in/thomas-o-brien-47078b165/",
  cv: "/CV.pdf",
  scholar: "https://scholar.google.com/citations?user=lz3DFZoAAAAJ&hl=en",
};

export type Project = CollectionEntry<"projects">;

export async function getProjects() {
  const all = await getCollection("projects", (p) => p.data.published);
  const byDate = (a: Project, b: Project) =>
    (b.data.date?.getTime() ?? 0) - (a.data.date?.getTime() ?? 0);
  const featured = all
    .filter((p) => p.data.featured)
    .sort((a, b) => a.data.featured! - b.data.featured!);
  const rest = all.filter((p) => !p.data.featured).sort(byDate);
  return { featured, rest, all: [...featured, ...rest] };
}

export const isVideo = (src?: string) => !!src && src.endsWith(".mp4");

/** Poster image for a video (generated alongside it), or the image itself. */
export const posterOf = (src: string) =>
  isVideo(src) ? src.replace(/\.mp4$/, ".webp") : src;

export const previewOf = (src: string) => src.replace(/\.mp4$/, "-preview.mp4");

export const year = (d?: Date) => (d ? d.getUTCFullYear().toString() : "");
