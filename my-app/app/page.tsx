"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import { Icon } from "@iconify/react"
import { motion } from "framer-motion"

function useTypewriter(text: string, speed: number = 100, delay: number = 500) {
  const [displayedText, setDisplayedText] = useState("")
  const [isComplete, setIsComplete] = useState(false)

  useEffect(() => {
    let timeout: NodeJS.Timeout
    let currentIndex = 0

    const startTyping = () => {
      timeout = setTimeout(function type() {
        if (currentIndex <= text.length) {
          setDisplayedText(text.slice(0, currentIndex))
          currentIndex++
          timeout = setTimeout(type, speed)
        } else {
          setIsComplete(true)
        }
      }, speed)
    }

    const delayTimeout = setTimeout(startTyping, delay)

    return () => {
      clearTimeout(timeout)
      clearTimeout(delayTimeout)
    }
  }, [text, speed, delay])

  return { displayedText, isComplete }
}

function TypewriterName() {
  const { displayedText, isComplete } = useTypewriter("Albert Leong", 120, 600)

  return (
    <h1 className="text-6xl md:text-7xl lg:text-8xl xl:text-9xl font-bold mb-8 text-balance tracking-tight leading-[0.95]">
      {displayedText}
      <span
        className={`inline-block w-[3px] md:w-[4px] lg:w-[5px] h-[0.85em] bg-primary ml-1 align-middle ${
          isComplete ? "animate-blink" : "animate-pulse"
        }`}
      />
    </h1>
  )
}

const projects = [
  {
    id: "vacuum-gripper",
    title: "Vacuum-Jammed Soft Robotic Gripper",
    description: "Doubled bending stiffness through bio-inspired interlocking ridges and layered frictional forces, improving upon existing academia.",
    image: "/softroboticgirrper.png",
    tags: ["SolidWorks", "Prototyping", "Research"],
    year: "2024",
  },
  {
    id: "otsuka-internship",
    title: "Otsuka Pharmaceutical IC Rejection System",
    description: "Implemented ID-based rejection feature for integrated circuits in ingestible sensor manufacturing during 12-week internship.",
    image: "/otsuka.png",
    tags: ["Semiconductor", "Manufacturing", "Documentation"],
    year: "2025",
  },
  {
    id: "combat-robotics",
    title: "Combat Robotics at Berkeley",
    description: "Leading CAD modeling, 3D printing, and rapid prototyping of robotic components with iterative testing for impact optimization.",
    image: "/combatrobotics.png",
    tags: ["CAD", "Prototyping", "Robotics"],
    year: "2025",
  },
]

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
    },
  },
}

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.6,
      ease: [0.22, 1, 0.36, 1] as const,
    },
  },
}

export default function HomePage() {
  return (
    <div className="min-h-screen bg-background">
      {/* Navigation */}
      <motion.nav
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
        className="fixed top-0 left-0 right-0 z-50 bg-background/70 backdrop-blur-xl border-b border-border/40"
      >
        <div className="max-w-7xl mx-auto px-6 lg:px-8 py-5 flex items-center justify-between">
          <Link href="/" className="text-lg font-semibold tracking-tight hover:text-primary transition-colors">
            Albert Leong
          </Link>
          <div className="flex items-center gap-10">
            <Link href="/" className="text-sm font-medium hover:text-primary transition-colors relative group">
              Home
              <span className="absolute -bottom-1.5 left-0 w-0 h-0.5 bg-primary group-hover:w-full transition-all duration-300" />
            </Link>
            <Link href="/projects" className="text-sm font-medium hover:text-primary transition-colors relative group">
              Projects
              <span className="absolute -bottom-1.5 left-0 w-0 h-0.5 bg-primary group-hover:w-full transition-all duration-300" />
            </Link>
            <Link href="/about" className="text-sm font-medium hover:text-primary transition-colors relative group">
              About
              <span className="absolute -bottom-1.5 left-0 w-0 h-0.5 bg-primary group-hover:w-full transition-all duration-300" />
            </Link>
          </div>
        </div>
      </motion.nav>

      {/* Hero Section */}
      <section className="relative pt-40 pb-32 px-6 lg:px-8 overflow-hidden">
        <div className="absolute inset-0 gradient-overlay" />
        <div className="absolute inset-0 grid-background opacity-40" />

        <div className="max-w-7xl mx-auto relative">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease: [0.16, 1, 0.3, 1], delay: 0.1 }}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="inline-block mb-6"
            >
              <div className="px-4 py-2 bg-primary/10 border border-primary/20 rounded-full">
                <span className="text-sm font-medium text-primary">Mechanical Engineer</span>
              </div>
            </motion.div>

            <TypewriterName />

            <p className="text-xl md:text-2xl lg:text-3xl text-muted-foreground mb-12 max-w-4xl text-balance leading-relaxed font-light">
              Specializing in soft robotics, biomechanics research, and manufacturing systems at UC Berkeley
            </p>

            <div className="flex flex-wrap items-center gap-4">
              <motion.a
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                href="mailto:albert.leong@example.com"
                className="inline-flex items-center gap-2.5 px-8 py-4 bg-primary text-primary-foreground rounded-xl font-medium hover:opacity-90 transition-all shadow-lg shadow-primary/20"
              >
                <Icon icon="mdi:email-outline" className="w-5 h-5" />
                Get in Touch
              </motion.a>
              <motion.a
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                href="/Albert_Leong_Resume.pdf"
                download
                className="inline-flex items-center gap-2.5 px-8 py-4 border-2 border-border rounded-xl font-medium hover:bg-accent/50 transition-all"
              >
                <Icon icon="mdi:download" className="w-5 h-5" />
                Download Resume
              </motion.a>
            </div>
          </motion.div>

          {/* Social Links */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.5 }}
            className="flex items-center gap-5 mt-16"
          >
            {[
              { icon: "mdi:linkedin", href: "https://www.linkedin.com/in/albertleong/" },
            ].map((social, index) => (
              <motion.a
                key={index}
                whileHover={{ y: -4 }}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                className="w-11 h-11 flex items-center justify-center rounded-xl bg-card border border-border text-muted-foreground hover:text-foreground hover:border-primary/50 transition-all"
              >
                <Icon icon={social.icon} className="w-5 h-5" />
              </motion.a>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Featured Projects Grid */}
      <section className="py-32 px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="mb-16"
          >
            <h2 className="text-5xl md:text-6xl lg:text-7xl font-bold mb-6 tracking-tight">Featured Projects</h2>
            <p className="text-xl text-muted-foreground font-light max-w-2xl leading-relaxed">
              A selection of engineering projects showcasing innovation and technical excellence.
            </p>
          </motion.div>

          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
          >
            {projects.map((project) => (
              <motion.div key={project.id} variants={itemVariants} className="group">
                <Link href={`/projects/${project.id}`} className="block">
                  <motion.div
                    whileHover={{ y: -8 }}
                    transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                    className="bg-card border border-border rounded-2xl overflow-hidden transition-all duration-300 hover:border-primary/50 hover:shadow-xl hover:shadow-primary/5"
                  >
                    <div className="aspect-video overflow-hidden bg-muted">
                      <img
                        src={project.image || "/placeholder.svg"}
                        alt={project.title}
                        className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
                      />
                    </div>
                    <div className="p-7">
                      <h3 className="text-2xl font-semibold mb-3 group-hover:text-primary transition-colors tracking-tight">
                        {project.title}
                      </h3>
                      <p className="text-muted-foreground mb-6 leading-relaxed">{project.description}</p>
                      <div className="flex flex-wrap gap-2">
                        {project.tags.map((tag) => (
                          <span
                            key={tag}
                            className="text-xs font-medium px-3 py-1.5 bg-secondary/50 text-secondary-foreground rounded-lg border border-border"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>
                  </motion.div>
                </Link>
              </motion.div>
            ))}
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="text-center mt-16"
          >
            <Link
              href="/projects"
              className="inline-flex items-center gap-2 text-lg font-medium text-primary hover:gap-3 transition-all group"
            >
              View All Projects
              <Icon icon="mdi:arrow-right" className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Expertise Section */}
      <section className="py-32 px-6 lg:px-8 relative overflow-hidden">
        <div className="absolute inset-0 bg-muted/30" />
        <div className="absolute inset-0 grid-background opacity-20" />

        <div className="max-w-7xl mx-auto relative">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="mb-16"
          >
            <h2 className="text-5xl md:text-6xl lg:text-7xl font-bold mb-6 tracking-tight">Expertise</h2>
            <p className="text-xl text-muted-foreground font-light max-w-2xl leading-relaxed">
              Core competencies and technical skills across multiple engineering disciplines.
            </p>
          </motion.div>

          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"
          >
            {[
              { icon: "mdi:cog-outline", title: "Mechanical Design", desc: "SolidWorks, FEA, System Optimization" },
              { icon: "mdi:robot-outline", title: "Soft Robotics", desc: "Gripper design, Prototyping" },
              { icon: "mdi:heart-pulse", title: "Biomechanics", desc: "Medical data, Deep learning validation" },
              { icon: "mdi:printer-3d", title: "Fabrication", desc: "Objet 350, Stratasys J55, Zwick/Roell" },
            ].map((item, index) => (
              <motion.div
                key={index}
                variants={itemVariants}
                whileHover={{ y: -6 }}
                transition={{ duration: 0.3 }}
                className="bg-card border border-border rounded-2xl p-8 hover:border-primary/50 hover:shadow-xl hover:shadow-primary/5 transition-all"
              >
                <div className="w-14 h-14 rounded-xl bg-primary/10 border border-primary/20 flex items-center justify-center mb-5">
                  <Icon icon={item.icon} className="w-7 h-7 text-primary" />
                </div>
                <h3 className="text-xl font-semibold mb-2 tracking-tight">{item.title}</h3>
                <p className="text-muted-foreground leading-relaxed">{item.desc}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-16 px-6 lg:px-8 border-t border-border">
        <div className="max-w-7xl mx-auto text-center text-sm text-muted-foreground">
          <p>© 2025 Albert Leong. All rights reserved.</p>
        </div>
      </footer>
    </div>
  )
}
