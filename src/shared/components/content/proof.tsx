import { FEATURED_PROJECT, FEATURED_VIDEO_ID, FEATURED_VIDEO_PITCH, FEATURED_VIDEO_TITLE, SECTIONS } from "@constants/defaults";
import { esProjects, projects } from "@constants/projects";
// The proof card keeps the rollout screenshot; the project lists use the icon thumbnail.
import LewmPushT from "@lib/assets/lewm-push-t.png";
import youtubeVideos from "@constants/youtube-videos.json";
import { useStore } from "@nanostores/react";
import { ArrowRight, Play } from "lucide-react";
import { useState } from "react";
import { langStore } from "src/shared/stores/lang-store";
import { DotList, SectionHeader } from "./terminal-list";

function FeaturedVideo() {
  const lang = useStore(langStore);
  const [playing, setPlaying] = useState(false);
  const video = youtubeVideos.find((v) => v.videoId === FEATURED_VIDEO_ID) ?? youtubeVideos[0];
  if (!video) return null;

  return (
    <article className="flex flex-col border border-signal/60 bg-signal/[0.04]">
      <div className="relative aspect-[12/5] w-full overflow-hidden bg-black">
        {playing ? (
          <iframe
            src={`https://www.youtube-nocookie.com/embed/${video.videoId}?autoplay=1&rel=0`}
            title={video.title}
            allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
            allowFullScreen
            className="absolute inset-0 h-full w-full"
          />
        ) : (
          <button
            type="button"
            onClick={() => setPlaying(true)}
            aria-label={`Play: ${video.title}`}
            className="group absolute inset-0"
          >
            <img src={video.thumbnail} alt="" loading="lazy" decoding="async" className="h-full w-full object-cover object-[center_28%]" />
            <span className="absolute inset-0 flex items-center justify-center bg-black/35 transition-colors group-hover:bg-black/15">
              <span className="flex h-11 w-11 items-center justify-center border-2 border-signal bg-black/70 transition-transform group-hover:scale-105">
                <Play className="ml-1 h-5 w-5 fill-signal text-signal" />
              </span>
            </span>
          </button>
        )}
      </div>
      <div className="flex flex-col gap-1.5 p-4">
        <p className="text-[11px] uppercase tracking-wider text-signal/60">video</p>
        <p className="text-base font-bold text-foreground md:text-lg" title={video.title}>
          {FEATURED_VIDEO_TITLE || video.title}
        </p>
        <p className="text-sm text-foreground/80">{FEATURED_VIDEO_PITCH[lang]}</p>
        <a
          href={video.link}
          target="_blank"
          rel="noreferrer"
          className="mt-1 flex w-fit items-center gap-1 text-sm text-muted-foreground transition-colors hover:text-foreground"
        >
          YouTube
          <ArrowRight className="h-3.5 w-3.5" />
        </a>
      </div>
    </article>
  );
}

function FeaturedResearch() {
  const lang = useStore(langStore);
  const project = (lang === "en" ? projects : esProjects).find((p) => p.name === FEATURED_PROJECT);
  if (!project) return null;

  return (
    <a
      href={project.link}
      target="_blank"
      rel="noreferrer"
      className="group flex flex-col border border-border transition-colors hover:border-foreground/40"
    >
      <div className="flex aspect-[3/1] w-full items-center justify-center overflow-hidden bg-white">
        <img src={LewmPushT.src} alt={project.name} loading="lazy" decoding="async" className="h-full w-full object-contain" />
      </div>
      <div className="flex flex-1 flex-col gap-1.5 p-4">
        <p className="text-[11px] uppercase tracking-wider text-muted-foreground/50">research · hugging face</p>
        <p className="text-base font-bold text-foreground md:text-lg">{project.name}</p>
        <p className="text-sm text-foreground/80">{project.tagline ?? project.description}</p>
        <DotList items={project.skills} className="mt-auto pt-2" />
        <span className="flex w-fit items-center gap-1 text-sm text-muted-foreground transition-colors group-hover:text-foreground">
          {lang === "en" ? "model card" : "ficha del modelo"}
          <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
        </span>
      </div>
    </a>
  );
}

export function Proof() {
  const lang = useStore(langStore);

  return (
    <section id="proof">
      <SectionHeader index="00" title={SECTIONS.proof[lang]} />
      <div className="grid gap-4 py-5 xl:grid-cols-[3fr_2fr]">
        <FeaturedVideo />
        <FeaturedResearch />
      </div>
    </section>
  );
}
