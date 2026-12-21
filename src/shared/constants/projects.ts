import Acodear from "@lib/assets/acodear.png";
import Musicfy from "@lib/assets/musicfy.png";
import Portfolio from "@lib/assets/portfolio.png";
import SvgBuilder from "@lib/assets/svg-builder.png";
import Znotes from "@lib/assets/znotes.png";
import EVals from "@lib/assets/e-vals.png";
import SamVsYolo from "@lib/assets/sam-vs-yolo.png";
import GlobalConnect from "@lib/assets/global-connect.png";
import JepaLnn from "@lib/assets/jepa-lnn.png";
import ComyIcon from "@lib/assets/comy-icon.png";
import LewmPushT from "@lib/assets/lewm-push-t.png";

export interface ProjectLink {
  label: string;
  href: string;
  /** "store" renders as the primary button; anything else is an IconName for a social link. */
  icon: "store" | "instagram" | "tiktok" | "youtube" | "github" | "linkedin";
}

export interface Project {
  name: string;
  image: string;
  link: string;
  description: string;
  skills: string[];
  featured?: boolean;
  /** Short pitch shown on featured cards instead of the description. */
  tagline?: string;
  highlights?: string[];
  kind?: string;
  /** Extra destinations shown as buttons on featured cards (store, social networks). */
  links?: ProjectLink[];
  /** Vertical promo video (served from /public) shown on featured cards. */
  ad?: { src: string; poster: string };
  accentColor?: string;
}

export const projects: Project[] = [
  {
    name: "Comy",
    tagline: "Micro-lessons for learning AI.",
    highlights: ["duolingo-style lessons", "daily challenges", "streaks", "XP", "leagues"],
    kind: "personal project",
    links: [
      { label: "Get it on Google Play", href: "https://play.google.com/store/apps/details?id=com.acodear.comy", icon: "store" },
      { label: "Instagram", href: "https://www.instagram.com/comy.34/", icon: "instagram" },
      { label: "TikTok", href: "https://www.tiktok.com/@comy.34", icon: "tiktok" },
    ],
    ad: { src: "/videos/comy-ad-en.mp4", poster: "/videos/comy-ad-en.jpg" },
    image: ComyIcon.src,
    description:
      "Duolingo-style micro-lessons for learning AI — short daily challenges, streaks, XP and leagues, wrapped around a custom WebGL mascot animated from scratch.",
    link: "https://play.google.com/store/apps/details?id=com.acodear.comy",
    skills: ["React Native", "Expo", "TypeScript", "Three.js"],
    featured: true,
    accentColor: "#5eeab4",
  },
  {
    name: "Acodear",
    tagline: "Learn to code by doing.",
    highlights: ["video lessons", "hints", "built-in code editor"],
    image: Acodear.src,
    description: "Platform to learn to code, with video instructions, hints and a built-in code editor.",
    link: "https://www.acodear.com",
    skills: ["TypeScript", "Python", "Docker", "AWS"],
    featured: true,
    accentColor: "#5eeab4",
  },
  {
    name: "SAM vs YOLO",
    image: SamVsYolo.src,
    description:
      "Live segmentation comparison between lightweight versions of YOLO and SAM, tested in real time using SuperTuxKart as the testing ground.",
    link: "https://martin76ec.github.io/sam-vs-yolo/",
    skills: ["Python", "YOLO", "SAM", "Computer Vision"],
  },
  {
    name: "GlobalConnect",
    image: GlobalConnect.src,
    description:
      "GlobalProtect-compatible VPN plugin for the Omarchy bar. Lists, connects, and disconnects NetworkManager VPN profiles (OpenConnect and OpenVPN) without ever touching sudo.",
    link: "https://plugins.omarchy.org/plugin.html?id=dev.martin.global-connect",
    skills: ["Python", "QML", "NetworkManager", "Linux"],
  },
  {
    name: "LeWM Push-T Extended",
    image: LewmPushT.src,
    tagline: "World-model research: does a robot's imagination hold up on shapes it has never seen?",
    description:
      "A small (5.7M) JEPA world model trained from pixels on Push-T with new block shapes, testing whether its imagined rollouts hold up on shapes it has never seen.",
    link: "https://huggingface.co/martin76ec/lewm-push-t-extended",
    skills: ["Python", "PyTorch", "JEPA", "World Models"],
  },
  {
    name: "jepa-lnn",
    image: JepaLnn.src,
    description:
      "Controlled experiments swapping LeWM's PushT world-model predictor for other architectures (Transformer, MLP, Liquid Neural Network), with a post-hoc decoder for qualitative rollout inspection.",
    link: "https://github.com/martin76ec/jepa-lnn",
    skills: ["Python", "PyTorch", "JEPA", "Liquid Neural Networks"],
  },
  {
    name: "e-vals",
    image: EVals.src,
    description: "A simple web app to evaluate mathematical expressions with a clean interface.",
    link: "https://github.com/martin76ec/e-vals",
    skills: ["TypeScript", "React", "Next.js"],
  },
  {
    name: "svg-tsx-builder",
    image: SvgBuilder.src,
    description:
      "A library to manage your icons without overhead. It transforms your SVGs into individual React components with an easy-to-use selector.",
    link: "https://github.com/martin76ec/svg-tsx-builder",
    skills: ["TypeScript"],
  },
  {
    name: "Musicfy",
    image: Musicfy.src,
    description:
      "A project collection designed to create a self-hosted music streaming platform, offering complete control and customization for your music experience.",
    link: "https://github.com/martin76ec/musicfy",
    skills: ["TypeScript", "Remix", "Postgres", "Docker", "API UX"],
  },
];

export const esProjects: Project[] = [
  {
    name: "Comy",
    tagline: "Microlecciones para aprender IA.",
    highlights: ["lecciones estilo duolingo", "retos diarios", "rachas", "XP", "ligas"],
    kind: "proyecto personal",
    links: [
      { label: "Disponible en Google Play", href: "https://play.google.com/store/apps/details?id=com.acodear.comy", icon: "store" },
      { label: "Instagram", href: "https://www.instagram.com/comy.34/", icon: "instagram" },
      { label: "TikTok", href: "https://www.tiktok.com/@comy.34", icon: "tiktok" },
    ],
    ad: { src: "/videos/comy-ad-en.mp4", poster: "/videos/comy-ad-en.jpg" },
    image: ComyIcon.src,
    description:
      "Microlecciones gamificadas para aprender IA, al estilo Duolingo — retos diarios cortos, rachas, XP y ligas, con una mascota animada en WebGL hecha desde cero.",
    link: "https://play.google.com/store/apps/details?id=com.acodear.comy",
    skills: ["React Native", "Expo", "TypeScript", "Three.js"],
    featured: true,
    accentColor: "#5eeab4",
  },
  {
    name: "Acodear",
    tagline: "Aprende a programar haciendo.",
    highlights: ["lecciones en video", "pistas", "editor de código integrado"],
    image: Acodear.src,
    description:
      "Plataforma para aprender a programar, con instrucciones en video, pistas y un editor de código integrado.",
    link: "https://dev.acodear.io",
    skills: ["TypeScript", "Python", "AWS Amplify", "AWS Lambda", "Dynamo DB", "Docker"],
    featured: true,
  },
  {
    name: "SAM vs YOLO",
    image: SamVsYolo.src,
    description:
      "Comparación en vivo de segmentación entre versiones ligeras de YOLO y SAM, probadas en tiempo real usando SuperTuxKart como banco de pruebas.",
    link: "https://martin76ec.github.io/sam-vs-yolo/",
    skills: ["Python", "YOLO", "SAM", "Visión por computadora"],
  },
  {
    name: "GlobalConnect",
    image: GlobalConnect.src,
    description:
      "Plugin de VPN compatible con GlobalProtect para la barra de Omarchy. Lista, conecta y desconecta perfiles VPN de NetworkManager (OpenConnect y OpenVPN) sin usar sudo.",
    link: "https://plugins.omarchy.org/plugin.html?id=dev.martin.global-connect",
    skills: ["Python", "QML", "NetworkManager", "Linux"],
  },
  {
    name: "LeWM Push-T Extended",
    image: LewmPushT.src,
    tagline: "Investigación en modelos del mundo: ¿la imaginación de un robot se sostiene con formas que nunca ha visto?",
    description:
      "Un modelo de mundo JEPA pequeño (5.7M) entrenado desde píxeles en Push-T con nuevas formas de bloque, que evalúa si sus rollouts imaginados se sostienen en formas que nunca ha visto.",
    link: "https://huggingface.co/martin76ec/lewm-push-t-extended",
    skills: ["Python", "PyTorch", "JEPA", "Modelos del mundo"],
  },
  {
    name: "jepa-lnn",
    image: JepaLnn.src,
    description:
      "Experimentos controlados reemplazando el predictor del modelo de mundo PushT de LeWM por otras arquitecturas (Transformer, MLP, Liquid Neural Network), con un decoder post-hoc para inspección cualitativa de rollouts.",
    link: "https://github.com/martin76ec/jepa-lnn",
    skills: ["Python", "PyTorch", "JEPA", "Liquid Neural Networks"],
  },
  {
    name: "svg-tsx-builder",
    image: SvgBuilder.src,
    description:
      "Un potente paquete npm diseñado para convertir una colección de íconos SVG en componentes individuales de TypeScript (TSX). Incluye un componente Icon versátil que permite a los desarrolladores renderizar cualquier ícono de manera dinámica. Ideal para proyectos que requieren una gestión de íconos escalable y mantenible.",
    link: "https://github.com/martin76ec/svg-tsx-builder",
    skills: ["TypeScript", "SVG", "Arquitectura basada en componentes"],
  },
  {
    name: "Znotes",
    image: Znotes.src,
    description: "Una aplicación de React Native para escribir notas de libros.",
    link: "https://github.com/martin76ec/znotes",
    skills: ["React Native", "TypeScript"],
  },
  {
    name: "Musicfy",
    image: Musicfy.src,
    description:
      "Una colección de proyectos diseñada para crear una plataforma de streaming de música autoalojada, que ofrece control total y personalización para tu experiencia musical.",
    link: "https://github.com/martin76ec/musicfy",
    skills: ["TypeScript", "Remix", "SSR", "Rust", "Postgres", "Supabase", "GoAuth", "Docker", "API REST", "API RPC"],
  },
  {
    name: "e-vals",
    image: EVals.src,
    description: "Una aplicación web sencilla para evaluar expresiones matemáticas con una interfaz limpia.",
    link: "https://github.com/martin76ec/e-vals",
    skills: ["TypeScript", "React", "Next.js"],
  },
  {
    name: "Portfolio v3",
    image: Portfolio.src,
    description:
      "Un sitio web en Astro React que tiene como objetivo mostrar mis habilidades para crear sistemas fiables y utilizables.",
    link: "https://github.com/martin76ec/martin76ec.github.io",
    skills: ["TypeScript", "Astro"],
  },
];
