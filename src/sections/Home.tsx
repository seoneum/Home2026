import BlurText from "@/components/BlurText"
import { Button } from "@/components/ui/button"
import { SITE } from "@/data/site"
import { assetUrl } from "@/lib/asset"

export function Home() {
  return (
    <section
      id="home"
      className="relative isolate flex min-h-dvh w-full items-center justify-center overflow-hidden px-5 pt-16 pb-12 text-center md:pt-[72px]"
      style={{ background: "var(--bg-gradient-home)" }}
    >
      <img
        src={assetUrl("img/inha-united.jpg")}
        alt="Inha-United@Home team members at Inha University"
        fetchPriority="high"
        className="absolute inset-0 -z-20 size-full object-cover object-center"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 bg-black/50"
      />

      <div className="mx-auto flex w-full max-w-4xl flex-col items-center justify-center gap-5 sm:gap-6">
        <BlurText
          as="h1"
          text={SITE.name}
          trigger="load"
          animateBy="words"
          direction="bottom"
          delay={60}
          stepDuration={0.35}
          blur={8}
          distance={24}
          loop={false}
          className="justify-center text-center text-[clamp(2.25rem,6vw,4rem)] leading-tight font-bold tracking-[-0.02em] text-white [text-shadow:0_4px_10px_rgba(0,0,0,0.3)]"
        />

        <p className="max-w-2xl text-[clamp(1rem,2vw,1.35rem)] leading-relaxed text-white/95 [text-shadow:0_2px_5px_rgba(0,0,0,0.3)] tabular-nums">
          {SITE.tagline}
        </p>

        <div className="pt-2">
          <Button
            asChild
            size="lg"
            className="h-12 rounded-lg bg-primary px-8 text-base font-semibold text-primary-foreground shadow-[0_4px_15px_rgba(0,120,255,0.35)] transition-[background-color,transform] duration-200 hover:-translate-y-0.5 hover:bg-primary-dark motion-reduce:transition-none motion-reduce:hover:translate-y-0"
          >
            <a href="#about">Learn More</a>
          </Button>
        </div>
      </div>
    </section>
  )
}
