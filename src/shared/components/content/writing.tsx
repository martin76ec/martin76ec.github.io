import { HIDDEN_BLOG_POSTS } from "@constants/defaults";
import mediumPosts from "@constants/medium-posts.json";
import youtubeVideos from "@constants/youtube-videos.json";
import { Play } from "lucide-react";
import { DotList, ListRow, Tile } from "./terminal-list";

interface Entry {
  kind: "post" | "video";
  title: string;
  link: string;
  date: Date;
  image: string;
  description: string;
  tags: string[];
}

function entries(): Entry[] {
  const posts: Entry[] = mediumPosts
    .filter((p) => !HIDDEN_BLOG_POSTS.includes(p.title))
    .map((p) => ({
      kind: "post",
      title: p.title,
      link: p.link,
      date: new Date(p.pubDate),
      image: p.image,
      description: p.description,
      tags: p.categories,
    }));
  const videos: Entry[] = youtubeVideos.map((v) => ({
    kind: "video",
    title: v.title,
    link: v.link,
    date: new Date(v.pubDate),
    image: v.thumbnail,
    description: v.description,
    tags: [],
  }));
  return [...posts, ...videos].sort((a, b) => b.date.getTime() - a.date.getTime());
}

function formatDate(d: Date) {
  return d.toLocaleDateString("en-US", { year: "numeric", month: "short" });
}

export function WritingList({ limit }: { limit?: number }) {
  const all = entries();
  const shown = limit ? all.slice(0, limit) : all;

  return (
    <div className="flex flex-col">
      {shown.map((e) => (
        <ListRow
          key={e.link}
          href={e.link}
          aside={formatDate(e.date)}
          tile={
            <div className="relative">
              <Tile src={e.image} alt={e.title} imgClassName="object-cover p-0" />
              {e.kind === "video" && (
                <Play className="absolute inset-0 m-auto h-4 w-4 fill-white text-white drop-shadow" />
              )}
            </div>
          }
        >
          <p className="line-clamp-1 text-base font-bold text-foreground md:text-lg">{e.title}</p>
          <p className="line-clamp-1 text-sm text-foreground/80">{e.description}</p>
          <DotList items={[e.kind, ...e.tags]} max={4} />
        </ListRow>
      ))}
    </div>
  );
}
