import { useState } from "react"
import { Play } from "lucide-react"

import { SectionHeading } from "@/components/site/SectionHeading"
import { AspectRatio } from "@/components/ui/aspect-ratio"
import { RBY1_URL, SITE } from "@/data/site"

export function Media() {
  const [playing, setPlaying] = useState(false)

  const thumbnailUrl = `https://i.ytimg.com/vi/${SITE.youtubeVideoId}/hqdefault.jpg`
  const embedUrl = `https://www.youtube-nocookie.com/embed/${SITE.youtubeVideoId}?autoplay=1`

  return (
    <section id="media" className="bg-background py-20 md:py-24">
      <div className="mx-auto flex max-w-4xl flex-col items-center gap-6 px-4 text-center sm:px-6">
        <SectionHeading>Media</SectionHeading>

        <p className="text-base text-muted-foreground sm:text-lg">
          Our Robots:{" "}
          <a
            href={RBY1_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="font-semibold text-primary hover:underline focus-visible:rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            RB-Y1 from Rainbow Robotics
          </a>
        </p>

        <div className="w-full max-w-3xl overflow-hidden rounded-2xl bg-black shadow-[0_12px_30px_rgba(0,0,0,0.12)]">
          <AspectRatio ratio={16 / 9}>
            {playing ? (
              <iframe
                src={embedUrl}
                title="Inha-United@Home robot demonstration video"
                className="size-full border-0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              />
            ) : (
              <button
                type="button"
                onClick={() => setPlaying(true)}
                aria-label="Play Inha-United@Home robot demonstration video"
                className="group relative block size-full cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-inset"
              >
                <img
                  src={thumbnailUrl}
                  alt="Inha-United@Home RB-Y1 robot demonstration video thumbnail"
                  loading="lazy"
                  className="size-full object-cover transition-transform duration-300 group-hover:scale-[1.02] motion-reduce:transition-none motion-reduce:group-hover:scale-none"
                />
                <span
                  aria-hidden="true"
                  className="absolute inset-0 bg-black/25 transition-colors duration-200 group-hover:bg-black/35"
                />
                <span
                  aria-hidden="true"
                  className="absolute top-1/2 left-1/2 flex size-16 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-primary text-primary-foreground shadow-[0_6px_20px_rgba(0,0,0,0.35)] transition-[background-color,transform] duration-200 group-hover:scale-105 group-hover:bg-primary-dark motion-reduce:transition-none motion-reduce:group-hover:scale-none sm:size-20"
                >
                  <Play className="ml-1 size-7 fill-current sm:size-8" />
                </span>
              </button>
            )}
          </AspectRatio>
        </div>
      </div>
    </section>
  )
}
