"use client"

import { motion } from "framer-motion"
import Image from "next/image"
import { Instagram, Facebook, Linkedin } from "lucide-react"

export default function Footer() {
  const currentYear = new Date().getFullYear()

  const socialLinks = [
    {
      name: "Instagram",
      url: "https://www.instagram.com/bhavya_shah_04?igsh=djA1NnQ0c3l1aWpi",
      icon: Instagram,
    },
    {
      name: "Facebook",
      url: "https://www.facebook.com/bhavya.shah.526875",
      icon: Facebook,
    },
    {
      name: "LinkedIn",
      url: "https://www.linkedin.com/in/bhavya-shah-101a43248/",
      icon: Linkedin,
    },
  ]

  return (
    <footer className="bg-background border-t border-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        {/* Top Section - Logo on left, Navigation and Contact on right */}
        <motion.div
          className="flex flex-col lg:flex-row lg:justify-between gap-12"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          {/* Left - Logo */}
          <div className="flex flex-col gap-6 lg:max-w-md">
            <Image src="/images/bs.png" alt="Bhavya Shah Logo" width={120} height={120} className="w-28 h-28" />
            <p className="text-sm font-light leading-relaxed text-muted-foreground">
             A hobby photographer capturing moments that felt worth remembering, shaped by light and perspective.
            </p>
          </div>

          {/* Right - Navigation and Contact */}
          <div className="flex flex-col sm:flex-row gap-12 sm:gap-16">
            {/* Navigation */}
            <div className="flex flex-col gap-4">
              <h3 className="text-xs font-semibold uppercase tracking-widest text-foreground">Navigation</h3>
              <nav className="flex flex-col gap-3">
                {["Home", "Information", "Gallery", "Contact"].map((item) => (
                  <a
                    key={item}
                    href={`#${item.toLowerCase()}`}
                    className="text-sm font-light text-muted-foreground hover:text-foreground transition-colors duration-300"
                  >
                    {item}
                  </a>
                ))}
              </nav>
            </div>

            {/* Contact & Social */}
            <div className="flex flex-col gap-6">
              <div className="flex flex-col gap-4">
                <h3 className="text-xs font-semibold uppercase tracking-widest text-foreground">Get in Touch</h3>
                <a
                  href="mailto:bhavyashah7409@gmail.com"
                  className="text-sm font-light text-muted-foreground hover:text-foreground transition-colors duration-300"
                >
                  bhavyashah7409@gmail.com
                </a>
              </div>

              {/* Social Links */}
              <div className="flex gap-6">
                {socialLinks.map((social) => {
                  const Icon = social.icon
                  return (
                    <motion.a
                      key={social.name}
                      href={social.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-foreground hover:text-primary transition-colors duration-300"
                      whileHover={{ scale: 1.1 }}
                      whileTap={{ scale: 0.95 }}
                      aria-label={social.name}
                    >
                      <Icon size={24} strokeWidth={1.5} />
                    </motion.a>
                  )
                })}
              </div>
            </div>
          </div>
        </motion.div>

        {/* Bottom Section - Copyright */}
        <motion.div
          className="mt-12 pt-8 border-t border-border"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          viewport={{ once: true }}
        >
          <p className="text-xs font-light tracking-widest uppercase text-muted-foreground text-center lg:text-left">
            © {currentYear} Bhavya Shah. All Rights Reserved.
          </p>
        </motion.div>
      </div>
    </footer>
  )
}
