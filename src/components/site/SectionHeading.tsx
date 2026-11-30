import type { ReactNode } from "react"

import { cn } from "@/lib/utils"

interface SectionHeadingProps {
  children: ReactNode
  align?: "center" | "left"
  className?: string
}

export function SectionHeading({
  children,
  align = "center",
  className,
}: SectionHeadingProps) {
  return (
    <h2
      className={cn(
        "text-[clamp(1.75rem,2.6vw,2.75rem)] leading-tight font-bold tracking-[-0.02em] text-foreground",
        align === "center" ? "text-center" : "text-center lg:text-left",
        className
      )}
    >
      {children}
    </h2>
  )
}
