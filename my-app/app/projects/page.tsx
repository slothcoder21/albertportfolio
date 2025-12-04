"use client"

import Link from "next/link"
import { motion } from "framer-motion"

const allProjects = [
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
      staggerChildren: 0.08,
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

export default function ProjectsPage() {
  return (
    <div className="min-h-screen bg-background">
      {/* Navigation */}
      <motion.nav
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-md border-b border-border"
      >
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <Link href="/" className="text-xl font-semibold">
            Albert Leong
          </Link>
          <div className="flex items-center gap-8">
            <Link href="/" className="text-sm hover:text-primary transition-colors">
              Home
            </Link>
            <Link href="/projects" className="text-sm text-primary">
              Projects
            </Link>
            <Link href="/about" className="text-sm hover:text-primary transition-colors">
              About
            </Link>
          </div>
        </div>
      </motion.nav>

      {/* Header */}
      <section className="pt-32 pb-12 px-6">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1], delay: 0.2 }}
          >
            <h1 className="text-5xl md:text-6xl font-bold mb-6">All Projects</h1>
            <p className="text-xl text-muted-foreground max-w-3xl text-balance">
              A collection of research and engineering projects spanning soft robotics, biomechanics,
              pharmaceutical manufacturing, and combat robotics at UC Berkeley.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Projects Grid */}
      <section className="py-12 px-6 pb-20">
        <div className="max-w-7xl mx-auto">
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            {allProjects.map((project) => (
              <motion.div key={project.id} variants={itemVariants} whileHover={{ y: -8 }} className="group">
                <Link href={`/projects/${project.id}`} className="block">
                  <div className="bg-card border border-border rounded-lg overflow-hidden transition-all duration-300 hover:border-primary">
                    <div className="aspect-video overflow-hidden relative">
                      <img
                        src={project.image || "/placeholder.svg"}
                        alt={project.title}
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                      <div className="absolute top-4 right-4 bg-background/80 backdrop-blur-sm px-3 py-1 rounded-full text-xs font-medium">
                        {project.year}
                      </div>
                    </div>
                    <div className="p-6">
                      <h3 className="text-xl font-semibold mb-2 group-hover:text-primary transition-colors">
                        {project.title}
                      </h3>
                      <p className="text-muted-foreground mb-4 text-sm leading-relaxed">{project.description}</p>
                      <div className="flex flex-wrap gap-2">
                        {project.tags.map((tag) => (
                          <span
                            key={tag}
                            className="text-xs px-3 py-1 bg-secondary text-secondary-foreground rounded-full"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </Link>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 px-6 border-t border-border">
        <div className="max-w-7xl mx-auto text-center text-sm text-muted-foreground">
          <p>© 2025 Albert Leong. All rights reserved.</p>
        </div>
      </footer>
    </div>
  )
}
