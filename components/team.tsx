"use client"

import { motion } from "framer-motion"

const teamMembers = [
  {
    name: "Adv. Rohan Mehta",
    specialty: "Criminal Law Expert",
    image: "/professional-indian-lawyer-portrait--formal-suit--.jpg",
  },
  {
    name: "Adv. Priya Sharma",
    specialty: "Family Law Specialist",
    image: "/professional-indian-female-lawyer-portrait-1.jpg",
  },
  {
    name: "Adv. Karan Verma",
    specialty: "Corporate Consultant",
    image: "/professional-indian-lawyer-portrait--formal-suit--.jpg",
  },
  {
    name: "Adv. Neha Iyer",
    specialty: "Civil Litigation Expert",
    image: "/professional-indian-female-lawyer-portrait-2.jpg",
  },
]

export default function Team() {
  return (
    <section id="team" className="py-20 bg-muted">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl font-bold text-primary mb-4">Our Legal Team</h2>
          <p className="text-lg text-foreground/70 max-w-2xl mx-auto text-balance">
            Meet the experienced professionals dedicated to your legal success
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {teamMembers.map((member, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="bg-card rounded-lg overflow-hidden shadow-lg hover:shadow-xl transition-shadow"
            >
              <img src={member.image || "/placeholder.svg"} alt={member.name} className="w-full h-64 object-cover" />
              <div className="p-6 text-center">
                <h3 className="text-xl font-bold text-primary mb-2">{member.name}</h3>
                <p className="text-secondary font-semibold">{member.specialty}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
