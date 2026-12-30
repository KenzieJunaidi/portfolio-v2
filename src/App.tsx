import { useEffect, useState, useRef } from "react"
import { motion } from "motion/react"
import { PixelLoader } from "@/components/effects/PixelLoader"
import { useSectionTransition } from "@/hooks/useSectionTransition"
import { noiseUrl } from "@/lib/noise"

import { Loading } from "@/components/Loading"
import { Header } from "@/components/Header"
import { Hero } from "@/components/Hero"
import { Experience } from "@/components/Experience"
import { Projects } from "@/components/Projects"
import { Contact } from "@/components/Contact"
import { Footer } from "@/components/Footer"

export default function App() {
  const [loaded, setLoaded] = useState(false)
  const pageRef = useRef<HTMLDivElement>(null)
  useSectionTransition(pageRef)

  useEffect(() => {
    const timer = setTimeout(() => setLoaded(true), 2000)
    return () => clearTimeout(timer)
  }, [])

  const grain = { backgroundImage: `url(${noiseUrl})` }

  return (
    <>
      <motion.main
        initial={{ opacity: 0 }}
        animate={{ opacity: loaded ? 1 : 0 }}
        transition={{ duration: 1, ease: "easeOut" }}
        className="bg-foreground"
      >
        <div ref={pageRef} className="mx-auto w-full h-fit">
          <div className="relative z-10 bg-background [image-rendering:pixelated] *:[image-rendering:auto]" style={grain}>
            <Header />
            <Hero />
            <div className="flex flex-col mx-auto max-w-[1920px]">
              <Experience />
              <Projects />
              <Contact />
            </div>
          </div>

          <div className="sticky bottom-0 z-0 mx-auto max-w-[1920px]">
            <Footer />
          </div>
        </div>
      </motion.main>

      <PixelLoader reveal={loaded}>
        <Loading />
      </PixelLoader>
    </>
  )
}