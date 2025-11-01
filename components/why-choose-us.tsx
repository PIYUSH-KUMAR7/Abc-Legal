"use client"

import { motion } from "framer-motion"
import { Award, Users, Target, Lightbulb } from "lucide-react"

const reasons = [
  {
    icon: Award,
    title: "Experienced Lawyers",
    description: "Our team brings decades of combined experience in various legal fields.",
  },
  {
    icon: Users,
    title: "Transparent Consultation",
    description: "We believe in clear communication and transparent dealings with all clients.",
  },
  {
    icon: Target,
    title: "Proven Results",
    description: "Our track record speaks for itself with numerous successful case outcomes.",
  },
  {
    icon: Lightbulb,
    title: "Client-Centered Approach",
    description: "Your needs are our priority. We tailor solutions for each unique situation.",
  },
]

export default function WhyChooseUs() {
  return (
    <section className="py-20 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl font-bold text-primary mb-4">Why Choose Abc Legal</h2>
          <p className="text-lg text-foreground/70 max-w-2xl mx-auto text-balance">
            Excellence, integrity, and results
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {reasons.map((reason, index) => {
            const Icon = reason.icon
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="text-center"
              >
                <div className="mb-4 flex justify-center">
                  <div className="p-3 bg-secondary/20 rounded-lg">
                    <Icon className="text-secondary" size={32} />
                  </div>
                </div>
                <h3 className="text-lg font-bold text-primary mb-2">{reason.title}</h3>
                <p className="text-foreground/70 text-sm">{reason.description}</p>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
