"use client"

import Link from "next/link"
import { Icon } from "@iconify/react"
import { motion } from "framer-motion"

const experience = [
  {
    company: "Otsuka America Pharmaceutical Inc.",
    role: "Manufacturing Engineer Intern",
    period: "May 2025 - August 2025",
    description:
      "Improved post-processing for Otsuka's ingestible sensor product, gaining semiconductor and pharmaceutical experience.",
    achievements: [
      "Implemented an ID-based rejection feature for integrated circuits, improving system functionality",
      "Collaborated with cross-functional teams and drafted documentation for manufacturing usage",
      "Delivered a capstone project of project outcomes to management at Otsuka America's Princeton headquarters",
    ],
  },
  {
    company: "UC Berkeley - Soft Robotics Research",
    role: "Lead Researcher",
    period: "February 2025 - Present",
    description: "Spearheading research on ridged soft gripper simulations as lead researcher, exploring design variations.",
    achievements: [
      "Conducted FEA simulations for ridged soft gripper variations",
      "Fabricated prototypes using Stratasys J55 Printer",
      "Validated performance with Zwick/Roell Universal Testing Machine",
    ],
  },
  {
    company: "UC Berkeley - Biomechanics Lab",
    role: "Lab Assistant",
    period: "August 2025 - Present",
    description: "Performing in vivo medical data collection to validate StrainNet, a tendon deformation deep learning model.",
    achievements: [
      "Post-processed ultrasound, EMG, and dynamometer data",
      "Predicted full-field strain maps from collected data",
      "Contributed to deep learning model validation efforts",
    ],
  },
  {
    company: "UC Berkeley - Soft Robotics Research",
    role: "Undergraduate Researcher",
    period: "August 2024 - Present",
    description: "Designed and tested a vacuum-jammed laminar soft gripper to improve bending stiffness and controlled movement.",
    achievements: [
      "Doubled the bending stiffness of previous designs through optimized structural performance",
      "Implemented layered frictional forces and bio-inspired interlocking ridges",
      "Modeled designs in SolidWorks, fabricated prototypes using Objet 350 Printer",
    ],
  },
  {
    company: "Combat Robotics at Berkeley",
    role: "Team Member",
    period: "August 2025 - Present",
    description: "Leading efforts in CAD modeling, 3D printing, and rapid prototyping of robotic components.",
    achievements: [
      "Applied principles of mechanical design and materials selection",
      "Conducted iterative testing to optimize performance under impact",
      "Contributed to rapid prototyping workflows for competitive robots",
    ],
  },
]

const education = [
  {
    degree: "Bachelor of Sciences in Mechanical Engineering",
    school: "University of California, Berkeley",
    period: "Graduating December 2026",
    focus: "GPA: 3.76 | Coursework: Designing for the Human Body, Solid Mechanics, Mechanical Behavior of Materials, Fluid Mechanics",
  },
]

const skills = [
  { category: "Technical Skills", items: ["SolidWorks", "Python", "FEA", "System Optimization"] },
  { category: "Testing & Fabrication", items: ["Zwick/Roell Universal Testing", "Objet 350 Printing", "Stratasys J55 Printer"] },
  { category: "Soft Skills", items: ["Research and Development", "Positive Communication", "Cross-functional Teamwork", "Documentation Review"] },
  { category: "Awards & Honors", items: ["Eagle Scout Rank - Boy Scouts of America"] },
]

const volunteering = [
  {
    role: "Private Tutor",
    organization: "Independent",
    period: "August 2022 - May 2024",
    description: "Tutored high school students in Calculus AB, Physics C: Mechanics, and Calculus BC",
  },
  {
    role: "Merit Badge Counselor",
    organization: "Boy Scouts of America",
    period: "August 2025 - Present",
    description: "Mentoring and evaluating youth in achieving merit badges, teaching technical skills and leadership principles",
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

export default function AboutPage() {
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
            <Link href="/projects" className="text-sm hover:text-primary transition-colors">
              Projects
            </Link>
            <Link href="/about" className="text-sm text-primary">
              About
            </Link>
          </div>
        </div>
      </motion.nav>

      {/* Header */}
      <section className="pt-32 pb-12 px-6">
        <div className="max-w-5xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1], delay: 0.2 }}
          >
            <h1 className="text-5xl md:text-6xl font-bold mb-6">About Me</h1>
            <p className="text-xl text-muted-foreground leading-relaxed max-w-3xl">
              I'm a Mechanical Engineering student at UC Berkeley with a passion for soft robotics, biomechanics research,
              and manufacturing systems. My work spans from designing vacuum-jammed soft grippers to validating deep learning
              models for medical applications. I bring hands-on experience from industry internships and research labs.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Philosophy */}
      <section className="py-12 px-6">
        <div className="max-w-5xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="bg-muted/30 rounded-lg p-8 md:p-12"
          >
            <Icon icon="mdi:lightbulb-outline" className="w-12 h-12 text-primary mb-4" />
            <h2 className="text-2xl font-bold mb-4">Engineering Philosophy</h2>
            <p className="text-muted-foreground leading-relaxed">
              I believe great engineering combines rigorous research with hands-on prototyping. My approach integrates
              CAD modeling, FEA simulations, and physical testing to validate designs. From bio-inspired soft robotics
              to pharmaceutical manufacturing systems, I'm driven by the goal of creating solutions that improve upon
              existing work and push the boundaries of what's possible.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Experience */}
      <section className="py-12 px-6">
        <div className="max-w-5xl mx-auto">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-3xl font-bold mb-8"
          >
            Experience
          </motion.h2>
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="space-y-8"
          >
            {experience.map((job, index) => (
              <motion.div key={index} variants={itemVariants} className="border-l-2 border-primary pl-6 pb-8 last:pb-0">
                <div className="flex items-start justify-between mb-2">
                  <div>
                    <h3 className="text-xl font-semibold">{job.role}</h3>
                    <p className="text-primary font-medium">{job.company}</p>
                  </div>
                  <span className="text-sm text-muted-foreground">{job.period}</span>
                </div>
                <p className="text-muted-foreground mb-4">{job.description}</p>
                <ul className="space-y-2">
                  {job.achievements.map((achievement, i) => (
                    <li key={i} className="flex items-start gap-2 text-sm">
                      <Icon icon="mdi:circle-small" className="w-5 h-5 text-primary flex-shrink-0" />
                      <span className="text-muted-foreground">{achievement}</span>
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Education */}
      <section className="py-12 px-6 bg-muted/30">
        <div className="max-w-5xl mx-auto">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-3xl font-bold mb-8"
          >
            Education
          </motion.h2>
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="space-y-6"
          >
            {education.map((edu, index) => (
              <motion.div
                key={index}
                variants={itemVariants}
                whileHover={{ x: 8 }}
                className="bg-card border border-border rounded-lg p-6"
              >
                <div className="flex items-start justify-between mb-2">
                  <div>
                    <h3 className="text-lg font-semibold">{edu.degree}</h3>
                    <p className="text-primary font-medium">{edu.school}</p>
                  </div>
                  <span className="text-sm text-muted-foreground">{edu.period}</span>
                </div>
                <p className="text-sm text-muted-foreground">{edu.focus}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Skills */}
      <section className="py-12 px-6">
        <div className="max-w-5xl mx-auto">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-3xl font-bold mb-8"
          >
            Skills & Expertise
          </motion.h2>
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="grid grid-cols-1 md:grid-cols-2 gap-6"
          >
            {skills.map((skillGroup, index) => (
              <motion.div key={index} variants={itemVariants} className="bg-card border border-border rounded-lg p-6">
                <h3 className="font-semibold mb-4 flex items-center gap-2">
                  <Icon icon="mdi:tools" className="w-5 h-5 text-primary" />
                  {skillGroup.category}
                </h3>
                <div className="flex flex-wrap gap-2">
                  {skillGroup.items.map((skill) => (
                    <span key={skill} className="text-sm px-3 py-1 bg-secondary text-secondary-foreground rounded-full">
                      {skill}
                    </span>
                  ))}
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Volunteering */}
      <section className="py-12 px-6 bg-muted/30">
        <div className="max-w-5xl mx-auto">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-3xl font-bold mb-8"
          >
            Volunteering
          </motion.h2>
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="space-y-6"
          >
            {volunteering.map((vol, index) => (
              <motion.div
                key={index}
                variants={itemVariants}
                whileHover={{ x: 8 }}
                className="bg-card border border-border rounded-lg p-6"
              >
                <div className="flex items-start justify-between mb-2">
                  <div>
                    <h3 className="text-lg font-semibold">{vol.role}</h3>
                    <p className="text-primary font-medium">{vol.organization}</p>
                  </div>
                  <span className="text-sm text-muted-foreground">{vol.period}</span>
                </div>
                <p className="text-sm text-muted-foreground">{vol.description}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Contact CTA */}
      <section className="py-20 px-6">
        <div className="max-w-5xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="bg-primary text-primary-foreground rounded-lg p-12 text-center"
          >
            <h2 className="text-3xl font-bold mb-4">Let's Work Together</h2>
            <p className="text-lg mb-8 opacity-90">Interested in collaborating on your next engineering project?</p>
            <div className="flex items-center justify-center gap-4">
              <motion.a
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                href="mailto:albert.leong@example.com"
                className="inline-flex items-center gap-2 px-6 py-3 bg-primary-foreground text-primary rounded-lg hover:opacity-90 transition-opacity"
              >
                <Icon icon="mdi:email-outline" className="w-5 h-5" />
                Get in Touch
              </motion.a>
              <motion.a
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                href="https://linkedin.com"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3 border-2 border-primary-foreground text-primary-foreground rounded-lg hover:bg-primary-foreground/10 transition-colors"
              >
                <Icon icon="mdi:linkedin" className="w-5 h-5" />
                Connect on LinkedIn
              </motion.a>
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
