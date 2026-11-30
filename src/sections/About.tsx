import { useEffect, useState } from "react"
import { ChevronLeft, ChevronRight, FileText } from "lucide-react"

import { GitHubIcon, YouTubeIcon } from "@/components/site/BrandIcons"
import { SectionHeading } from "@/components/site/SectionHeading"
import { Button } from "@/components/ui/button"
import { SITE } from "@/data/site"
import { assetUrl } from "@/lib/asset"
import { usePrefersReducedMotion } from "@/lib/media"
import { cn } from "@/lib/utils"

const ABOUT_PHOTOS = [
  {
    src: "img/inha-united.jpg",
    alt: "Inha-United@Home team photo 1",
  },
  {
    src: "img/team_home1.jpg",
    alt: "Inha-United@Home team photo 2",
  },
] as const

export function About() {
  const [activeIndex, setActiveIndex] = useState(0)
  const [paused, setPaused] = useState(false)
  const prefersReducedMotion = usePrefersReducedMotion()

  useEffect(() => {
    if (prefersReducedMotion || paused) return undefined
    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % ABOUT_PHOTOS.length)
    }, 4000)
    return () => window.clearInterval(timer)
  }, [prefersReducedMotion, paused])

  const showPrev = () => {
    setActiveIndex(
      (prev) => (prev - 1 + ABOUT_PHOTOS.length) % ABOUT_PHOTOS.length
    )
  }

  const showNext = () => {
    setActiveIndex((prev) => (prev + 1) % ABOUT_PHOTOS.length)
  }

  return (
    <section id="about" className="bg-background py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-5 sm:px-6">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="flex flex-col items-center text-center lg:col-span-6 lg:items-start lg:text-left">
            <SectionHeading align="left" className="mb-5">
              About Inha-United
            </SectionHeading>

            <p className="mb-3.5 max-w-[58ch] text-base leading-relaxed text-foreground sm:text-lg">
              Inha-United@Home is a collaborative team from four major robotics
              and AI laboratories at Inha University.
            </p>
            <p className="max-w-[58ch] text-sm leading-relaxed text-muted-foreground sm:text-base">
              We bring together expertise in perception, localization, control,
              and strategy to create the next generation of service robots.
            </p>

            <div className="mt-7 flex flex-wrap items-center justify-center gap-3 lg:justify-start">
              <Button
                asChild
                className="h-11 rounded-lg bg-primary px-5 text-sm font-semibold text-primary-foreground shadow-[0_4px_12px_rgba(0,120,255,0.28)] transition-[background-color,transform,box-shadow] duration-200 hover:-translate-y-0.5 hover:bg-primary-dark hover:shadow-[0_6px_16px_rgba(0,120,255,0.36)] motion-reduce:transition-none motion-reduce:hover:translate-y-0 sm:text-[15px]"
              >
                <a
                  href={assetUrl(SITE.tdpPath)}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <FileText data-icon="inline-start" aria-hidden="true" />
                  Team Description Paper
                </a>
              </Button>

              <Button
                asChild
                className="h-11 rounded-lg bg-primary px-5 text-sm font-semibold text-primary-foreground shadow-[0_4px_12px_rgba(0,120,255,0.28)] transition-[background-color,transform,box-shadow] duration-200 hover:-translate-y-0.5 hover:bg-primary-dark hover:shadow-[0_6px_16px_rgba(0,120,255,0.36)] motion-reduce:transition-none motion-reduce:hover:translate-y-0 sm:text-[15px]"
              >
                <a
                  href={SITE.github}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <GitHubIcon className="size-4" />
                  GitHub
                </a>
              </Button>

              <Button
                asChild
                className="h-11 rounded-lg bg-primary px-5 text-sm font-semibold text-primary-foreground shadow-[0_4px_12px_rgba(0,120,255,0.28)] transition-[background-color,transform,box-shadow] duration-200 hover:-translate-y-0.5 hover:bg-primary-dark hover:shadow-[0_6px_16px_rgba(0,120,255,0.36)] motion-reduce:transition-none motion-reduce:hover:translate-y-0 sm:text-[15px]"
              >
                <a
                  href={SITE.youtube}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <YouTubeIcon className="size-4" />
                  YouTube
                </a>
              </Button>
            </div>
          </div>

          <div
            className="order-first lg:order-last lg:col-span-6"
            onMouseEnter={() => setPaused(true)}
            onMouseLeave={() => setPaused(false)}
            onFocus={() => setPaused(true)}
            onBlur={() => setPaused(false)}
          >
            <div className="relative aspect-[16/10] w-full overflow-hidden rounded-2xl bg-secondary shadow-[0_15px_35px_rgba(0,0,0,0.12)]">
              {ABOUT_PHOTOS.map((photo, index) => (
                <img
                  key={photo.src}
                  src={assetUrl(photo.src)}
                  alt={photo.alt}
                  loading={index === 0 ? "eager" : "lazy"}
                  aria-hidden={index !== activeIndex}
                  className={cn(
                    "absolute inset-0 size-full object-cover object-center transition-opacity duration-500 motion-reduce:transition-none",
                    index === activeIndex
                      ? "opacity-100"
                      : "pointer-events-none opacity-0"
                  )}
                />
              ))}

              <button
                type="button"
                onClick={showPrev}
                aria-label="Previous team photo"
                className="absolute top-1/2 left-3 z-10 inline-flex size-11 -translate-y-1/2 items-center justify-center rounded-full bg-white/85 text-primary shadow-md transition-colors duration-150 hover:bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              >
                <ChevronLeft className="size-5" aria-hidden="true" />
              </button>

              <button
                type="button"
                onClick={showNext}
                aria-label="Next team photo"
                className="absolute top-1/2 right-3 z-10 inline-flex size-11 -translate-y-1/2 items-center justify-center rounded-full bg-white/85 text-primary shadow-md transition-colors duration-150 hover:bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              >
                <ChevronRight className="size-5" aria-hidden="true" />
              </button>
            </div>

            <div
              className="mt-3 flex items-center justify-center gap-1"
              role="tablist"
              aria-label="Team photos"
            >
              {ABOUT_PHOTOS.map((photo, index) => {
                const isActive = index === activeIndex
                return (
                  <button
                    key={photo.src}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    aria-label={`Show team photo ${index + 1}`}
                    onClick={() => setActiveIndex(index)}
                    className="inline-flex size-11 items-center justify-center rounded-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                  >
                    <span
                      className={cn(
                        "block h-2.5 rounded-full transition-[width,background-color] duration-200 motion-reduce:transition-none",
                        isActive
                          ? "w-6 bg-accent-brand"
                          : "w-2.5 bg-foreground/25 hover:bg-foreground/45"
                      )}
                    />
                  </button>
                )
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
