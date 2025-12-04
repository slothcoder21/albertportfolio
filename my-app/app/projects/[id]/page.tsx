"use client"

import Link from "next/link"
import { Icon } from "@iconify/react"
import { motion } from "framer-motion"
import { useParams } from "next/navigation"

const projectDetails: Record<string, any> = {
  "vacuum-gripper": {
    title: "Vacuum-Jammed Soft Robotic Gripper",
    description: "Doubled bending stiffness through bio-inspired interlocking ridges and layered frictional forces, improving upon existing academia.",
    image: "/softroboticgirrper.png",
    tags: ["SolidWorks", "Prototyping", "Research"],
    year: "2024",
    client: "UC Berkeley Research",
    duration: "Ongoing since August 2024",
    role: "Undergraduate Researcher",
    challenge:
      "Design a vacuum-jammed laminar soft gripper that improves bending stiffness and controlled movement compared to existing designs in academic literature.",
    solution:
      "Optimized structural performance through layered frictional forces and bio-inspired interlocking ridges. Modeled designs in SolidWorks, fabricated prototypes using Objet 350 Printer, and validated performance with Zwick/Roell Universal Testing Machine.",
    results: [
      "Doubled the bending stiffness of previous designs",
      "Improved upon existing academia with novel bio-inspired approach",
      "Successfully fabricated and tested multiple prototype iterations",
      "Validated performance through universal testing machine analysis",
    ],
    technologies: ["SolidWorks", "Objet 350 Printer", "Zwick/Roell Universal Testing Machine", "Vacuum Systems"],
  },
  "otsuka-internship": {
    title: "Otsuka Pharmaceutical IC Rejection System",
    description: "Implemented ID-based rejection feature for integrated circuits in ingestible sensor manufacturing.",
    image: "/otsuka.png",
    tags: ["Semiconductor", "Manufacturing", "Documentation"],
    year: "2025",
    client: "Otsuka America Pharmaceutical Inc.",
    duration: "12 weeks (May - August 2025)",
    role: "Manufacturing Engineer Intern",
    challenge:
      "Improve post-processing capabilities for Otsuka's ingestible sensor product and implement quality control features for integrated circuit manufacturing.",
    solution:
      "Implemented an ID-based rejection feature for Otsuka's integrated circuits through documentation review and independent research. Collaborated with cross-functional teams and drafted comprehensive documentation for manufacturing usage.",
    results: [
      "Successfully implemented ID-based rejection feature",
      "Improved system functionality for IC quality control",
      "Drafted documentation for manufacturing team usage",
      "Delivered capstone project to management at Princeton headquarters",
    ],
    technologies: ["Semiconductor Manufacturing", "Documentation Systems", "Quality Control", "Cross-functional Collaboration"],
  },
  "combat-robotics": {
    title: "Combat Robotics at Berkeley",
    description: "Leading CAD modeling, 3D printing, and rapid prototyping of robotic components for competitive combat robots.",
    image: "/combatrobotics.png",
    tags: ["CAD", "Prototyping", "Robotics"],
    year: "2025",
    client: "Combat Robotics at Berkeley",
    duration: "Ongoing since August 2025",
    role: "Team Member",
    challenge:
      "Design and prototype robotic components that can withstand high-impact competitive combat while optimizing for weight, strength, and performance.",
    solution:
      "Leading efforts in CAD modeling, 3D printing, and rapid prototyping. Applying principles of mechanical design, materials selection, and iterative testing to optimize performance under impact conditions.",
    results: [
      "Led CAD modeling efforts for robot components",
      "Implemented rapid prototyping workflows using 3D printing",
      "Optimized designs through iterative testing",
      "Applied materials selection principles for impact resistance",
    ],
    technologies: ["SolidWorks", "3D Printing", "Rapid Prototyping", "Materials Selection", "Mechanical Design"],
  },
}

export default function ProjectDetailPage() {
  const params = useParams()
  const projectId = params.id as string
  const project = projectDetails[projectId] || projectDetails["hydraulic-system"]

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

      {/* Back Button */}
      <section className="pt-28 px-6">
        <div className="max-w-5xl mx-auto">
          <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.6 }}>
            <Link
              href="/projects"
              className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors"
            >
              <Icon icon="mdi:arrow-left" className="w-4 h-4" />
              Back to Projects
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Hero Image */}
      <section className="pt-8 px-6">
        <div className="max-w-5xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="aspect-video rounded-lg overflow-hidden border border-border"
          >
            <img src={project.image || "/placeholder.svg"} alt={project.title} className="w-full h-full object-cover" />
          </motion.div>
        </div>
      </section>

      {/* Project Header */}
      <section className="pt-12 px-6">
        <div className="max-w-5xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <h1 className="text-4xl md:text-5xl font-bold mb-4">{project.title}</h1>
            <p className="text-xl text-muted-foreground mb-6">{project.description}</p>
            <div className="flex flex-wrap gap-2 mb-8">
              {project.tags.map((tag: string) => (
                <span key={tag} className="text-sm px-4 py-2 bg-secondary text-secondary-foreground rounded-full">
                  {tag}
                </span>
              ))}
            </div>
          </motion.div>

          {/* Project Meta */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="grid grid-cols-2 md:grid-cols-4 gap-6 py-8 border-y border-border"
          >
            <div>
              <div className="text-sm text-muted-foreground mb-1">Year</div>
              <div className="font-semibold">{project.year}</div>
            </div>
            <div>
              <div className="text-sm text-muted-foreground mb-1">Client</div>
              <div className="font-semibold">{project.client}</div>
            </div>
            <div>
              <div className="text-sm text-muted-foreground mb-1">Duration</div>
              <div className="font-semibold">{project.duration}</div>
            </div>
            <div>
              <div className="text-sm text-muted-foreground mb-1">Role</div>
              <div className="font-semibold">{project.role}</div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Project Details */}
      <section className="py-16 px-6">
        <div className="max-w-5xl mx-auto space-y-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-2xl font-bold mb-4">Challenge</h2>
            <p className="text-muted-foreground leading-relaxed">{project.challenge}</p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-2xl font-bold mb-4">Solution</h2>
            <p className="text-muted-foreground leading-relaxed">{project.solution}</p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-2xl font-bold mb-4">Results</h2>
            <ul className="space-y-3">
              {project.results.map((result: string, index: number) => (
                <motion.li
                  key={index}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: index * 0.1 }}
                  className="flex items-start gap-3"
                >
                  <Icon icon="mdi:check-circle" className="w-6 h-6 text-primary flex-shrink-0 mt-0.5" />
                  <span className="text-muted-foreground">{result}</span>
                </motion.li>
              ))}
            </ul>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-2xl font-bold mb-4">Technologies Used</h2>
            <div className="flex flex-wrap gap-3">
              {project.technologies.map((tech: string) => (
                <motion.span
                  key={tech}
                  whileHover={{ scale: 1.05 }}
                  className="px-4 py-2 bg-muted rounded-lg text-sm font-medium"
                >
                  {tech}
                </motion.span>
              ))}
            </div>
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
