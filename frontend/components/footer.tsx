"use client"

import { motion } from "framer-motion"
import { Shield, Heart } from "lucide-react"

export function Footer() {
  return (
    <motion.footer 
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true }}
      className="border-t border-border/40 bg-card/50 py-12 px-4"
    >
      <div className="container mx-auto max-w-6xl">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          {/* Logo and Tagline */}
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-lg bg-primary/10 border border-primary/20">
              <Shield className="w-5 h-5 text-primary" />
            </div>
            <div>
              <span className="font-bold gradient-text">SecureMe</span>
              <p className="text-xs text-muted-foreground">Your security, our priority</p>
            </div>
          </div>

          {/* Links */}
          <nav className="flex items-center gap-6 text-sm text-muted-foreground">
            <a href="#" className="hover:text-foreground transition-colors">Privacy</a>
            <a href="#" className="hover:text-foreground transition-colors">Terms</a>
            <a href="#" className="hover:text-foreground transition-colors">Contact</a>
          </nav>

          {/* Copyright */}
          <p className="text-sm text-muted-foreground flex items-center gap-1">
            Made with <Heart className="w-4 h-4 text-primary fill-primary" /> by Hassan Solomon Sultan
          </p>
        </div>

        {/* Security Notice */}
        <motion.div 
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
          className="mt-8 pt-8 border-t border-border/40"
        >
          <p className="text-center text-xs text-muted-foreground max-w-2xl mx-auto">
            SecureMe Password Generator uses cryptographically secure random number generation 
            and never stores or transmits your passwords. All password generation happens 
            server-side with no logging or data retention.
          </p>
        </motion.div>
      </div>
    </motion.footer>
  )
}
