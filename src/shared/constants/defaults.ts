export type Theme = "dark" | "light";
export type Lang = "en" | "es";

export const DEFAULT_THEME: Theme = "dark";
export const DEFAULT_LANG: Lang = "en";

export const NAVBAR = {
  content: {
    en: "Content",
    es: "Contenido",
  },
  experience: {
    en: "Experience",
    es: "Experiencia",
  },
  projects: {
    en: "Projects",
    es: "Proyectos",
  },
};

export const SUMMARY = {
  experience: {
    en: "Experience",
    es: "Experiencia",
  },
  subExperience: {
    en: "Recent",
    es: "Reciente",
  },
  projects: {
    en: "Projects",
    es: "Proyectos",
  },
  subProjects: {
    en: "Meaningful",
    es: "Significativos",
  },
  blog: {
    en: "Blog",
    es: "Blog",
  },
  subBlogs: {
    en: "Latest Posts",
    es: "Recientes",
  },
  videos: {
    en: "Videos",
    es: "Videos",
  },
  subVideos: {
    en: "Latest Uploads",
    es: "Recientes",
  },
};

export const SECTIONS = {
  proof: { en: "Proof of work", es: "Prueba de trabajo" },
  proofTag: { en: "watch", es: "mira" },
  experience: { en: "Experience", es: "Experiencia" },
  recent: { en: "recent", es: "reciente" },
  projects: { en: "Projects", es: "Proyectos" },
  selectedWork: { en: "Selected work", es: "Trabajo seleccionado" },
  writing: { en: "Writing", es: "Escritos" },
  about: { en: "About", es: "Sobre mí" },
  all: { en: "all", es: "todo" },
};

/** What the "00 / Proof of work" block shows: a YouTube video id and a project name from projects.ts. */
export const FEATURED_VIDEO_ID = "_Z2A4Gl0N1Y";
/** Shorter display title for the featured card; the full YouTube title stays in youtube-videos.json. */
export const FEATURED_VIDEO_TITLE = "Fine-tuning GPT-2 in pure Python";
export const FEATURED_VIDEO_PITCH = {
  en: "Fine-tuning a language model from scratch: no notebooks, no AI-written code.",
  es: "Ajustando un modelo de lenguaje desde cero: sin notebooks, sin código escrito por IA.",
};
export const FEATURED_PROJECT = "LeWM Push-T Extended";

export const HIDDEN_BLOG_POSTS = ["Test Blog"];
export const MAX_BLOG_POSTS_HOME = 3;
export const MAX_VIDEOS_HOME = 3;
