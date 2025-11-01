"use client"

import { motion } from "framer-motion"
import { ArrowRight } from "lucide-react"

const articles = [
  {
    id: 1,
    title: "How to Choose the Right Lawyer for Your Case",
    excerpt: "Learn the key factors to consider when selecting legal representation that best fits your needs.",
    date: "Nov 15, 2024",
    image: "/law-books-and-office-desk.jpg",
  },
  {
    id: 2,
    title: "Understanding Bail Procedures in India",
    excerpt: "A comprehensive guide to bail procedures, types of bail, and what to expect during the bail hearing.",
    date: "Nov 10, 2024",
    image: "/courthouse-interior-with-judge-bench.jpg",
  },
  {
    id: 3,
    title: "Corporate Compliance: What Every Business Must Know",
    excerpt: "Essential compliance requirements for businesses and how to ensure legal adherence.",
    date: "Nov 5, 2024",
    image: "/business-meeting-with-legal-documents.jpg",
  },
]

export default function Insights() {
  return (
    <section id="insights" className="py-20 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl font-bold text-primary mb-4">Legal Insights & Blog</h2>
          <p className="text-lg text-foreground/70 max-w-2xl mx-auto text-balance">
            Stay informed with our latest legal articles and updates
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {articles.map((article, index) => (
            <motion.div
              key={article.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="bg-card rounded-lg overflow-hidden shadow-lg hover:shadow-xl transition-all hover:translate-y-[-4px]"
            >
              <img src={article.image || "/placeholder.svg"} alt={article.title} className="w-full h-48 object-cover" />
              <div className="p-6">
                <p className="text-sm text-secondary font-semibold mb-3">{article.date}</p>
                <h3 className="text-xl font-bold text-primary mb-3">{article.title}</h3>
                <p className="text-foreground/70 mb-4">{article.excerpt}</p>
                <button className="flex items-center gap-2 text-secondary font-semibold hover:opacity-70 transition-opacity">
                  Read More <ArrowRight size={16} />
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
