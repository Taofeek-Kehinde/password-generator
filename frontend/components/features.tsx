"use client"

import { motion } from "framer-motion"
import { Shield, Lock, Eye, Zap, Server, Fingerprint } from "lucide-react"

const features = [
  {
    icon: Lock,
    title: "Cryptographic Security",
    description: "Uses Python's secrets module for cryptographically secure random generation."
  },
  {
    icon: Eye,
    title: "No Data Storage",
    description: "Your passwords are never stored or logged. Complete privacy guaranteed."
  },
  {
    icon: Zap,
    title: "Instant Generation",
    description: "Generate complex passwords in milliseconds with our optimized backend."
  },
  {
    icon: Server,
    title: "Cross-Platform",
    description: "Works seamlessly across all modern browsers and devices."
  },
  {
    icon: Fingerprint,
    title: "Memorable Options",
    description: "Create word-based passwords that are both secure and easy to remember."
  },
  {
    icon: Shield,
    title: "Strength Analysis",
    description: "Real-time password strength evaluation with actionable feedback."
  },
]

export function Features() {
  return (
    <section id="features" className="py-20 px-4">
      <div className="container mx-auto max-w-6xl">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Enterprise-Grade Security
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Built with security-first principles to protect your digital identity
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, index) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ y: -5, transition: { duration: 0.2 } }}
              className="group p-6 rounded-xl bg-card border border-border/50 hover:border-primary/50 transition-all duration-300"
            >
              <div className="p-3 rounded-lg bg-primary/10 border border-primary/20 w-fit mb-4 group-hover:bg-primary/20 transition-colors">
                <feature.icon className="w-6 h-6 text-primary" />
              </div>
              <h3 className="text-lg font-semibold mb-2">{feature.title}</h3>
              <p className="text-muted-foreground text-sm">{feature.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
