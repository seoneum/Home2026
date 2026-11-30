import { DevTodoBadge } from "@/components/site/DevTodoBadge"
import { SiteHeader } from "@/components/site/SiteHeader"
import { About } from "@/sections/About"
import { Contact } from "@/sections/Contact"
import { Home } from "@/sections/Home"
import { Media } from "@/sections/Media"
import { OpenSource } from "@/sections/OpenSource"
import { People } from "@/sections/People"
import { Publications } from "@/sections/Publications"
import { Results } from "@/sections/Results"
import { Robot } from "@/sections/Robot"
import { Updates } from "@/sections/Updates"

export function App() {
  return (
    <div className="min-h-dvh bg-background text-foreground">
      <SiteHeader />
      <main>
        <Home />
        <About />
        <Robot />
        <Results />
        <People />
        <Publications />
        <OpenSource />
        <Media />
        <Updates />
      </main>
      <Contact />
      <DevTodoBadge />
    </div>
  )
}

export default App
