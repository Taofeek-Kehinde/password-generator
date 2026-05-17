"use client"

import { motion } from "framer-motion"
import { Shield, Sparkles, Lock, ArrowRight } from "lucide-react"
import { Header } from "@/components/header"
import { PasswordGenerator } from "@/components/password-generator"
import { Features } from "@/components/features"
import { Footer } from "@/components/footer"

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      
      <main className="flex-1">
        {/* Hero Section */}
        <section className="relative py-20 md:py-28 px-4 overflow-hidden">
          {/* Background Effects */}
          <div className="absolute inset-0 overflow-hidden pointer-events-none">
            <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/5 rounded-full blur-3xl" />
            <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-primary/5 rounded-full blur-3xl" />
          </div>

          <div className="container mx-auto max-w-6xl relative z-10">
            <div className="text-center mb-12">
              {/* Badge */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 text-sm text-primary mb-6"
              >
                <Sparkles className="w-4 h-4" />
                <span>Powered by Python & FastAPI</span>
              </motion.div>

              {/* Main Heading */}
              <motion.h1
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.1 }}
                className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 tracking-tight text-balance"
              >
                Generate{" "}
                <span className="gradient-text">Secure Passwords</span>
                <br />
                in Seconds
              </motion.h1>

              {/* Subtitle */}
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.2 }}
                className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto mb-8 text-pretty"
              >
                Create strong, unique, and memorable passwords with our enterprise-grade 
                password generator. Your security is our priority.
              </motion.p>

              {/* Trust Badges */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.3 }}
                className="flex flex-wrap items-center justify-center gap-6 mb-12 text-sm text-muted-foreground"
              >
                <div className="flex items-center gap-2">
                  <Shield className="w-5 h-5 text-primary" />
                  <span>No Data Storage</span>
                </div>
                <div className="flex items-center gap-2">
                  <Lock className="w-5 h-5 text-primary" />
                  <span>Cryptographically Secure</span>
                </div>
                <div className="flex items-center gap-2">
                  <ArrowRight className="w-5 h-5 text-primary" />
                  <span>Instant Generation</span>
                </div>
              </motion.div>
            </div>

            {/* Password Generator Card */}
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
            >
              <PasswordGenerator />
            </motion.div>
          </div>
        </section>

        {/* Features Section */}
        <Features />

        {/* Security Section */}
        <section id="security" className="py-20 px-4 bg-card/30">
          <div className="container mx-auto max-w-4xl">
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-center"
            >
              <div className="inline-flex items-center gap-2 p-3 rounded-full bg-primary/10 border border-primary/20 mb-6">
                <Shield className="w-6 h-6 text-primary" />
              </div>
              <h2 className="text-3xl md:text-4xl font-bold mb-6">
                Security You Can Trust
              </h2>
              <p className="text-muted-foreground text-lg mb-8 max-w-2xl mx-auto text-pretty">
                SecureMe Inc. is committed to protecting your digital security. Our password 
                generator is built on industry-standard security practices.
              </p>
              
              <div className="grid md:grid-cols-3 gap-6 text-left">
                <motion.div 
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.1 }}
                  className="p-6 rounded-xl bg-secondary/30 border border-border/50"
                >
                  <h3 className="font-semibold mb-2">Zero Knowledge</h3>
                  <p className="text-sm text-muted-foreground">
                    We never see, store, or log your generated passwords. What you create stays with you.
                  </p>
                </motion.div>
                
                <motion.div 
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.2 }}
                  className="p-6 rounded-xl bg-secondary/30 border border-border/50"
                >
                  <h3 className="font-semibold mb-2">CSPRNG</h3>
                  <p className="text-sm text-muted-foreground">
                    Cryptographically Secure Pseudo-Random Number Generator ensures true randomness.
                  </p>
                </motion.div>
                
                <motion.div 
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.3 }}
                  className="p-6 rounded-xl bg-secondary/30 border border-border/50"
                >
                  <h3 className="font-semibold mb-2">Open Standards</h3>
                  <p className="text-sm text-muted-foreground">
                    {`Built with Python's secrets module, designed specifically for cryptographic operations.`}
                  </p>
                </motion.div>
              </div>
            </motion.div>
          </div>
        </section>

        {/* About Section */}
        <section id="about" className="py-20 px-4">
          <div className="container mx-auto max-w-4xl text-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="text-3xl md:text-4xl font-bold mb-6">
                About <span className="gradient-text">SecureMe</span>
              </h2>
              <p className="text-muted-foreground text-lg max-w-2xl mx-auto text-pretty">
                SecureMe Inc. is a cyber-security company specializing in online security 
                and data protection. Our mission is to make the internet safer by providing 
                tools that help users protect their digital identity.
              </p>
            </motion.div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  )
}
