"use client"

import { motion } from "framer-motion"

export default function Information() {
  return (
    <section id="information" className="min-h-screen bg-background py-20 px-4 sm:px-6 lg:px-8 flex items-center">
      <div className="max-w-4xl mx-auto w-full">

        {/* Bio Section */}
        <motion.div
          className="space-y-6"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >

          <p className="text-lg font-light text-muted-foreground leading-relaxed">
            Hello there,
          </p>
          <p className="text-3xl sm:text-4xl font-light leading-relaxed text-balance">
           I’m a software developer originally from Almora, Uttarakhand, with a deep interest in photography as a creative pursuit. Photography is my way of slowing down—observing light, emotion, and authentic moments beyond everyday routines.
          </p>

          <p className="text-lg font-light text-muted-foreground leading-relaxed">
            My work includes landscapes, portraits, and experimental shots inspired by travel, everyday scenes, and changing perspectives. I enjoy exploring different styles and techniques, focusing on moments that feel natural and meaningful.
          </p>

          <p className="text-lg font-light text-muted-foreground leading-relaxed">
            For me, photography is about growth and curiosity—learning continuously, refining my eye, and capturing moments that feel timeless in their own quiet way.
          </p>
        </motion.div>

        {/* CTA */}
        <motion.div
          className="mt-12"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          viewport={{ once: true }}
        >
          <a
            href="#contact"
            className="inline-block px-6 py-2 border border-primary text-primary font-light tracking-widest uppercase text-sm hover:bg-primary hover:text-primary-foreground transition-all duration-300"
          >
            Get In Touch
          </a>
        </motion.div>
      </div>
    </section>
  )
}
