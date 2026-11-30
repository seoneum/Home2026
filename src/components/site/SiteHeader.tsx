import { useEffect, useState } from "react"
import { FileText, Menu } from "lucide-react"

import { GitHubIcon, YouTubeIcon } from "@/components/site/BrandIcons"
import { Button } from "@/components/ui/button"
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet"
import { NAV, SITE } from "@/data/site"
import { assetUrl } from "@/lib/asset"
import { cn } from "@/lib/utils"

export function SiteHeader() {
  const [activeId, setActiveId] = useState<string>("home")
  const [sheetOpen, setSheetOpen] = useState(false)

  useEffect(() => {
    const elements = NAV.map((item) => document.getElementById(item.id)).filter(
      (el): el is HTMLElement => el !== null
    )
    if (elements.length === 0) return

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort(
            (a, b) => a.boundingClientRect.top - b.boundingClientRect.top
          )
        if (visible.length > 0) {
          setActiveId(visible[0].target.id)
        }
      },
      { rootMargin: "-20% 0px -65% 0px", threshold: 0 }
    )

    for (const el of elements) {
      observer.observe(el)
    }
    return () => observer.disconnect()
  }, [])

  return (
    <header
      className="fixed inset-x-0 top-0 z-40 h-16 border-b border-primary/15 backdrop-blur-md md:h-[72px]"
      style={{ background: "var(--bg-gradient-header)" }}
    >
      <div className="mx-auto flex h-full max-w-7xl items-center justify-between gap-2 px-4 sm:px-6 xl:px-10">
        <a
          href="#home"
          className="inline-flex min-h-11 shrink-0 items-center rounded-md text-lg font-bold tracking-[-0.015em] text-black transition-colors duration-200 hover:text-primary-dark focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring xl:text-[1.45rem]"
        >
          {SITE.name}
        </a>

        {/* Desktop navigation (>= 1024px) */}
        <div className="hidden items-center gap-0.5 lg:flex xl:gap-1">
          <nav
            aria-label="Primary navigation"
            className="flex items-center gap-0.5 xl:gap-1"
          >
            {NAV.map((item) => {
              const isActive = activeId === item.id
              return (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  aria-current={isActive ? "location" : undefined}
                  className={cn(
                    "relative inline-flex min-h-11 items-center rounded-md px-2 text-[13px] font-medium whitespace-nowrap text-foreground transition-colors duration-200 hover:text-primary-dark focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring xl:px-2.5 xl:text-[15px]",
                    isActive &&
                      "font-semibold text-primary-dark after:absolute after:inset-x-2 after:bottom-2 after:h-0.5 after:rounded-full after:bg-accent-brand xl:after:inset-x-2.5"
                  )}
                >
                  {item.label}
                </a>
              )
            })}
          </nav>

          <span
            aria-hidden="true"
            className="mx-1 h-5 w-px bg-primary-dark/20 xl:mx-2"
          />

          <div className="flex items-center gap-0.5 xl:gap-1">
            <a
              href={assetUrl(SITE.tdpPath)}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Team Description Paper (PDF)"
              className="inline-flex min-h-11 items-center gap-1 rounded-md px-2 text-[13px] font-semibold text-primary-dark transition-colors duration-200 hover:bg-white/40 hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring xl:px-2.5 xl:text-sm"
            >
              <FileText className="size-4 shrink-0" aria-hidden="true" />
              <span>TDP</span>
            </a>

            <a
              href={SITE.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Inha-United@Home on GitHub"
              className="inline-flex size-11 items-center justify-center rounded-md text-foreground transition-colors duration-200 hover:bg-white/40 hover:text-primary-dark focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              <GitHubIcon className="size-[19px]" />
            </a>

            <a
              href={SITE.youtube}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Inha-United@Home on YouTube"
              className="inline-flex size-11 items-center justify-center rounded-md text-foreground transition-colors duration-200 hover:bg-white/40 hover:text-primary-dark focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              <YouTubeIcon className="size-[20px]" />
            </a>
          </div>
        </div>

        {/* Mobile drawer (< 1024px) */}
        <div className="flex items-center lg:hidden">
          <Sheet open={sheetOpen} onOpenChange={setSheetOpen}>
            <SheetTrigger asChild>
              <Button
                type="button"
                variant="ghost"
                size="icon"
                aria-label="Open navigation menu"
                className="size-11 rounded-lg text-black hover:bg-white/40 hover:text-primary-dark"
              >
                <Menu className="size-6" aria-hidden="true" />
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="w-72 sm:w-80">
              <SheetHeader className="border-b border-border pb-4">
                <SheetTitle>{SITE.name}</SheetTitle>
                <SheetDescription>
                  RoboCup@Home team, Inha University
                </SheetDescription>
              </SheetHeader>

              <nav
                aria-label="Mobile navigation"
                className="flex min-h-0 flex-1 flex-col gap-1 overflow-y-auto px-4 py-2"
              >
                {NAV.map((item) => {
                  const isActive = activeId === item.id
                  return (
                    <a
                      key={item.id}
                      href={`#${item.id}`}
                      onClick={() => setSheetOpen(false)}
                      aria-current={isActive ? "location" : undefined}
                      className={cn(
                        "flex min-h-11 items-center rounded-lg px-3 text-base font-medium transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
                        isActive
                          ? "bg-muted font-semibold text-primary"
                          : "text-foreground hover:bg-muted hover:text-primary"
                      )}
                    >
                      {item.label}
                    </a>
                  )
                })}
              </nav>

              <div className="mt-auto flex flex-col gap-2 border-t border-border p-4">
                <Button
                  asChild
                  className="h-11 w-full bg-primary text-primary-foreground hover:bg-primary-dark"
                >
                  <a
                    href={assetUrl(SITE.tdpPath)}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => setSheetOpen(false)}
                  >
                    <FileText data-icon="inline-start" aria-hidden="true" />
                    Team Description Paper
                  </a>
                </Button>

                <div className="grid grid-cols-2 gap-2">
                  <Button asChild variant="outline" className="h-11">
                    <a
                      href={SITE.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={() => setSheetOpen(false)}
                    >
                      <GitHubIcon className="size-4" />
                      GitHub
                    </a>
                  </Button>
                  <Button asChild variant="outline" className="h-11">
                    <a
                      href={SITE.youtube}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={() => setSheetOpen(false)}
                    >
                      <YouTubeIcon className="size-4" />
                      YouTube
                    </a>
                  </Button>
                </div>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  )
}
