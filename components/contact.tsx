"use client"

import type React from "react"

import { useState } from "react"
import { motion } from "framer-motion"
import { Github, Linkedin, Instagram, Facebook } from "lucide-react"

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  })
  const [submitted, setSubmitted] = useState(false)
  const [isLoading, setIsLoading] = useState(false)

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)

    try {
      const response = await fetch("https://formspree.io/f/xlgeqwlz", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          name: formData.name,
          email: formData.email,
          message: formData.message,
        }),
      })

      if (response.ok) {
        setSubmitted(true)
        setFormData({ name: "", email: "", message: "" })

        // Reset success message after 5 seconds
        setTimeout(() => {
          setSubmitted(false)
        }, 5000)
      } else {
        alert("Something went wrong. Please try again or email directly at bhavyashah7409@gmail.com")
      }
    } catch (error) {
      console.error("Error submitting form:", error)
      alert("Something went wrong. Please try again or email directly at bhavyashah7409@gmail.com")
    } finally {
      setIsLoading(false)
    }
  }

  const socialLinks = [
    { name: "GitHub", icon: Github, href: "https://github.com/BhavyaShah7409" },
    { name: "LinkedIn", icon: Linkedin, href: "https://www.linkedin.com/in/bhavya-shah-101a43248/" },
    { name: "Instagram", icon: Instagram, href: "https://www.instagram.com/bhavya_shah_04?igsh=djA1NnQ0c3l1aWpi" },
    { name: "Facebook", icon: Facebook, href: "https://www.facebook.com/bhavya.shah.526875" },
  ]

  return (
    <section id="contact" className="min-h-screen bg-card py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-3xl mx-auto">
        {/* Section Header */}
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <h2 className="text-4xl sm:text-5xl font-light tracking-tight mb-4">Get in Touch</h2>
          <p className="text-muted-foreground font-light tracking-wide">
            Let’s connect and share ideas worth capturing.
          </p>
        </motion.div>

        {/* Contact Form */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="mb-12"
        >
          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Name Field */}
            <div>
              <label htmlFor="name" className="block text-sm font-light tracking-widest uppercase text-foreground mb-3">
                Name
              </label>
              <input
                type="text"
                id="name"
                name="name"
                value={formData.name}
                onChange={handleChange}
                required
                className="w-full px-4 py-3 bg-background border border-border text-foreground placeholder-muted-foreground font-light focus:outline-none focus:ring-2 focus:ring-primary transition-colors duration-300"
                placeholder="Your name"
              />
            </div>

            {/* Email Field */}
            <div>
              <label
                htmlFor="email"
                className="block text-sm font-light tracking-widest uppercase text-foreground mb-3"
              >
                Email
              </label>
              <input
                type="email"
                id="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                required
                className="w-full px-4 py-3 bg-background border border-border text-foreground placeholder-muted-foreground font-light focus:outline-none focus:ring-2 focus:ring-primary transition-colors duration-300"
                placeholder="your@email.com"
              />
            </div>

            {/* Message Field */}
            <div>
              <label
                htmlFor="message"
                className="block text-sm font-light tracking-widest uppercase text-foreground mb-3"
              >
                Message
              </label>
              <textarea
                id="message"
                name="message"
                value={formData.message}
                onChange={handleChange}
                required
                rows={6}
                className="w-full px-4 py-3 bg-background border border-border text-foreground placeholder-muted-foreground font-light focus:outline-none focus:ring-2 focus:ring-primary transition-colors duration-300 resize-none"
                placeholder="Tell me about your project..."
              />
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              disabled={isLoading}
              className="w-full px-6 py-3 bg-primary text-primary-foreground font-light tracking-widest uppercase text-sm hover:bg-primary/90 disabled:opacity-50 transition-all duration-300 transform hover:scale-[1.02]"
            >
              {isLoading ? "Sending..." : "Send Message"}
            </button>
          </form>

          {/* Success Message */}
          {submitted && (
            <motion.div
              className="mt-4 p-4 bg-green-900/30 border border-green-700/50 text-green-100 text-center font-light tracking-wide"
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
            >
              Thank you for your message. I&apos;ll get back to you soon!
            </motion.div>
          )}
        </motion.div>
      </div>
    </section>
  )
}
