"use client"

import { motion } from "framer-motion"
import { Scale, Heart, Briefcase, Home, Gavel, FileText } from "lucide-react"

const practices = [
  {
    id: 1,
    title: "Criminal Law",
    description: "Defense and justice for complex criminal cases.",
    icon: Scale,
    image: "/golden-scales-of-justice-on-desk.jpg",
  },
  {
    id: 2,
    title: "Family Law",
    description: "Protecting family rights with compassion.",
    icon: Heart,
    image: "/handshake-and-contract-papers.jpg",
  },
  {
    id: 3,
    title: "Corporate Law",
    description: "Advising companies on legal compliance.",
    icon: Briefcase,
    image: "/business-team-signing-documents.jpg",
  },
  {
    id: 4,
    title: "Property Disputes",
    description: "Resolving ownership and tenancy issues.",
    icon: Home,
    image: "/office-legal-documents-flat-lay.jpg",
  },
  {
    id: 5,
    title: "Civil Litigation",
    description: "Transparent representation in civil matters.",
    icon: Gavel,
    image: "/courtroom-bench-close-up.jpg",
  },
  {
    id: 6,
    title: "Legal Documentation",
    description: "Contracts, agreements, and notarization.",
    icon: FileText,
    image: "/law-book-and-gavel-on-table.jpg",
  },
]

export default function PracticeAreas() {
  return (
    <section id="practice" className="py-20 bg-muted">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl font-bold text-primary mb-4">Our Practice Areas</h2>
          <p className="text-lg text-foreground/70 max-w-2xl mx-auto text-balance">
            Comprehensive legal services across multiple practice areas
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {practices.map((practice, index) => {
            const Icon = practice.icon
            return (
              <motion.div
                key={practice.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="bg-card rounded-lg overflow-hidden shadow-lg hover:shadow-xl transition-shadow"
              >
                <img
                  src={practice.image || "/placeholder.svg"}
                  alt={practice.title}
                  className="w-full h-48 object-cover"
                />
                <div className="p-6">
                  <div className="mb-4 text-secondary">
                    <Icon size={32} />
                  </div>
                  <h3 className="text-xl font-bold text-primary mb-3">{practice.title}</h3>
                  <p className="text-foreground/70">{practice.description}</p>
                </div>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
