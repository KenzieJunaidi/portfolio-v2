import { useEffect, useState } from "react"
import { motion } from "motion/react"
import { PixelLoader } from "@/components/effects/PixelLoader"

import { Loading } from "@/components/Loading"
import { Header } from "@/components/Header"
import { Hero } from "@/components/Hero"

export default function App() {
  const [loaded, setLoaded] = useState(false)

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
        className="flex h-screen items-center justify-center bg-black"
      >
        <Header/>
        <Hero/>
      </motion.main>

      <PixelLoader reveal={loaded}>
        <Loading />
      </PixelLoader>
    </>
  )
}