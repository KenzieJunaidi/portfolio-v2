import { useEffect, useState, useRef } from "react"
import { motion } from "motion/react"
import { PixelLoader } from "@/components/effects/PixelLoader"
import { useSectionTransition } from "@/hooks/useSectionTransition"

import { Loading } from "@/components/Loading"
import { Header } from "@/components/Header"
import { Hero } from "@/components/Hero"
import { Experience } from "@/components/Experience"
import { Projects } from "@/components/Projects"
import { Contact } from "@/components/Contact"

export default function App() {
  const [loaded, setLoaded] = useState(false)
  const pageRef = useRef<HTMLDivElement>(null)
  useSectionTransition(pageRef)

  useEffect(() => {
    const timer = setTimeout(() => setLoaded(true), 2000)
    return () => clearTimeout(timer)
  }, [])

  return (
    <>
      <motion.main
        initial={{ opacity: 0 }}
        animate={{ opacity: loaded ? 1 : 0 }}
        transition={{ duration: 1, ease: "easeOut" }}
        className="bg-background"
      >
        <div ref={pageRef} className="mx-auto w-full">
          <Header />
          <Hero />
          <div className="flex flex-col mx-auto max-w-[1920px]">
            <Experience />
            <Projects />
            <Contact />
          </div>
        </div>
      </motion.main>

      <PixelLoader reveal={loaded}>
        <Loading />
      </PixelLoader>
    </>
  )
}