"use client"

import { motion } from "framer-motion"

export default function About() {
  return (
    <section id="about" className="py-20 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <img src="/lawyer-explaining-legal-documents-to-clients--brig.jpg" alt="About Abc Legal" className="rounded-lg shadow-lg" />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl font-bold text-primary mb-6">About Abc Legal</h2>
            <p className="text-lg text-foreground/80 mb-4 text-balance">
              Abc Legal is a full-service law firm offering expert advice across civil, criminal, corporate, and family
              matters. Our mission is to deliver justice with honesty and excellence.
            </p>
            <p className="text-lg text-foreground/80 mb-8 text-balance">
              With years of experience and a team of dedicated professionals, we are committed to protecting your rights
              and achieving the best possible outcomes for our clients.
            </p>
            <button className="px-6 py-3 bg-primary text-primary-foreground font-semibold rounded-lg hover:opacity-90 transition-opacity">
              Learn More
            </button>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
