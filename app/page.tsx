"use client"

import { useState, useEffect } from "react"
import Navbar from "@/components/navbar"
import Hero from "@/components/hero"
import Information from "@/components/information"
import Gallery from "@/components/gallery"
import MorePhotos from "@/components/more-photos"
import Contact from "@/components/contact"
import Footer from "@/components/footer"

export default function Home() {
  const [visitCount, setVisitCount] = useState(0)

  useEffect(() => {
    const count = localStorage.getItem("visitCount")
    const newCount = Number.parseInt(count || "0") + 1
    localStorage.setItem("visitCount", newCount.toString())
    setVisitCount(newCount)
  }, [])

  return (
    <main className="bg-background text-foreground">
      <Navbar visitCount={visitCount} />
      <Hero />
      <Information />
      <Gallery />
      <MorePhotos />
      <Contact />
      <Footer />
    </main>
  )
}
