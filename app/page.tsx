'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { Phone, Sparkles, ArrowRight, Mail } from 'lucide-react'
import { SplineScene } from '@/components/ui/spline-scene'
import { Timeline } from '@/components/ui/modern-timeline'
import { AudioGallery } from '@/components/ui/audio-gallery'
import { Card } from '@/components/ui/card'
import { DemoModal } from '@/components/demo-modal'

const revenueJourney = [
  {
    title: "The 'Leaky Bucket' Problem",
    description: "You are busy on a job site or in a meeting. A potential customer calls. You don't pick up. They don't leave a voicemail—they just call your competitor. That is $500–$5,000 lost instantly.",
    status: "problem" as const,
    category: "Lost Revenue",
  },
  {
    title: "Lana Picks Up (Within 1 Second)",
    description: "Instead of voicemail, your AI agent answers immediately, 24/7. It sounds indistinguishable from a human, polite and professional, ensuring the lead feels heard.",
    status: "solution" as const,
    category: "Instant Response",
  },
  {
    title: "Intelligent Qualification",
    description: "The AI doesn't just say 'hello'. It asks the right questions: 'What is your budget?', 'Do you have a trade-in?', 'Is this an emergency?'. It filters out spam and tire-kickers for you.",
    status: "solution" as const,
    category: "AI Logic",
  },
  {
    title: "Automatic Appointment Booking",
    description: "Once qualified, the AI checks your real-time calendar and locks in the appointment while they are still on the phone. You get a notification: 'New Job Added'.",
    status: "result" as const,
    category: "Automation",
  },
  {
    title: "Revenue Realized",
    description: "You wake up to a calendar full of qualified jobs, not missed calls. Businesses using Propel AI see a 40% increase in booked appointments in the first 30 days.",
    status: "result" as const,
    category: "Growth",
  }
]

export default function Home() {
  const [isDemoOpen, setIsDemoOpen] = useState(false)

  return (
    <div className="min-h-screen bg-black text-white overflow-hidden">
      {/* Demo Modal */}
      <DemoModal open={isDemoOpen} onOpenChange={setIsDemoOpen} />

      {/* Navbar */}
      <nav className="fixed top-0 left-0 right-0 z-50 backdrop-blur-md bg-black/50 border-b border-white/10">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
            className="flex items-center gap-2"
          >
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-violet-500 to-fuchsia-500 flex items-center justify-center">
              <Sparkles className="w-4 h-4 text-white" />
            </div>
            <span className="text-xl font-bold bg-gradient-to-r from-white to-white/70 bg-clip-text text-transparent">
              Propel AI
            </span>
          </motion.div>

          <motion.button
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
            onClick={() => setIsDemoOpen(true)}
            className="group flex items-center gap-2 px-5 py-2.5 rounded-full bg-gradient-to-r from-violet-600 to-fuchsia-600 hover:from-violet-500 hover:to-fuchsia-500 transition-all duration-300 shadow-lg shadow-violet-500/25"
          >
            <span className="font-medium">Live Demo</span>
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </motion.button>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center bg-zinc-950">
        {/* Background Gradient Orbs */}
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-violet-500/20 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-fuchsia-500/20 rounded-full blur-3xl pointer-events-none" />

        <div className="relative z-10 max-w-7xl mx-auto px-6 pt-24 w-full">
          <div className="grid lg:grid-cols-2 gap-12 items-center min-h-[80vh]">
            {/* Left Column - Text Content */}
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="space-y-8"
            >
              {/* Badge */}
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5, delay: 0.4 }}
              >
                <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-gradient-to-r from-violet-500/10 to-fuchsia-500/10 border border-violet-500/20 text-sm font-medium">
                  <span className="relative flex h-2 w-2">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500"></span>
                  </span>
                  Accepting Beta Users
                </span>
              </motion.div>

              {/* Headline */}
              <div className="space-y-4">
                <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold leading-tight">
                  <span className="bg-gradient-to-r from-white via-white to-white/50 bg-clip-text text-transparent">
                    I fired my voicemail.
                  </span>
                  <br />
                  <span className="bg-gradient-to-r from-violet-400 via-fuchsia-400 to-pink-400 bg-clip-text text-transparent">
                    And hired an AI.
                  </span>
                </h1>
                <p className="text-lg md:text-xl text-white/60 max-w-lg leading-relaxed">
                  Experience the future of voice communication. Our AI assistant handles your calls
                  with human-like conversation, 24/7 availability, and perfect recall.
                </p>
              </div>

              {/* CTA Phone Number Box */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.6 }}
              >
                <Card className="inline-flex items-center gap-4 p-6 bg-gradient-to-r from-white/5 to-white/[0.02] border-white/10 hover:border-violet-500/50 transition-all duration-300 group cursor-pointer">
                  <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-violet-500 to-fuchsia-500 flex items-center justify-center shadow-lg shadow-violet-500/30">
                    <Phone className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <p className="text-sm text-white/50 mb-1">Try it now — Call us</p>
                    <p className="text-2xl font-bold tracking-wide bg-gradient-to-r from-white to-white/80 bg-clip-text text-transparent group-hover:from-violet-400 group-hover:to-fuchsia-400 transition-all duration-300">
                      +1 (737) 237-2761
                    </p>
                  </div>
                </Card>
              </motion.div>

              {/* Trust Badges */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.6, delay: 0.8 }}
                className="flex items-center gap-6 pt-4"
              >
                <div className="flex items-center gap-2 text-sm text-white/40">
                  <div className="w-2 h-2 rounded-full bg-green-500" />
                  <span>24/7 Available</span>
                </div>
                <div className="flex items-center gap-2 text-sm text-white/40">
                  <div className="w-2 h-2 rounded-full bg-violet-500" />
                  <span>Human-like Conversations</span>
                </div>
              </motion.div>
            </motion.div>

            {/* Right Column - 3D Spline Scene */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1, delay: 0.4 }}
              className="relative h-[500px] lg:h-[700px] w-full"
            >
              {/* Glow Effect Behind Robot */}
              <div className="absolute inset-0 bg-gradient-to-t from-violet-500/10 via-transparent to-transparent rounded-3xl pointer-events-none" />
              <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-3/4 h-32 bg-violet-500/20 blur-3xl rounded-full pointer-events-none" />

              <SplineScene
                scene="https://prod.spline.design/kZDDjO5HuC9GJUM2/scene.splinecode"
                className="w-full h-full"
              />
            </motion.div>
          </div>
        </div>
      </section>

      {/* How It Works Timeline Section */}
      <section className="py-20 bg-zinc-950">
        <div className="text-center mb-12">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-3xl md:text-5xl font-bold mb-4"
          >
            <span className="bg-gradient-to-r from-white to-white/80 bg-clip-text text-transparent">
              How Missed Calls Cost You Money
            </span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-gray-400 text-lg"
          >
            And how we fix it automatically.
          </motion.p>
        </div>
        <Timeline items={revenueJourney} />
      </section>

      {/* Voice Samples Section */}
      <AudioGallery />

      {/* Waitlist Section */}
      <section id="waitlist" className="relative py-24 bg-gradient-to-b from-black via-violet-950/20 to-black">
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjAwIiBoZWlnaHQ9IjIwMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZGVmcz48cGF0dGVybiBpZD0iZ3JpZCIgd2lkdGg9IjQwIiBoZWlnaHQ9IjQwIiBwYXR0ZXJuVW5pdHM9InVzZXJTcGFjZU9uVXNlIj48cGF0aCBkPSJNIDQwIDAgTCAwIDAgMCA0MCIgZmlsbD0ibm9uZSIgc3Ryb2tlPSJyZ2JhKDI1NSwyNTUsMjU1LDAuMDMpIiBzdHJva2Utd2lkdGg9IjEiLz48L3BhdHRlcm4+PC9kZWZzPjxyZWN0IHdpZHRoPSIxMDAlIiBoZWlnaHQ9IjEwMCUiIGZpbGw9InVybCgjZ3JpZCkiLz48L3N2Zz4=')] opacity-50" />

        <div className="relative max-w-3xl mx-auto px-6 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="space-y-8"
          >
            <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-gradient-to-br from-violet-500/20 to-fuchsia-500/20 border border-violet-500/20 mb-4">
              <Mail className="w-7 h-7 text-violet-400" />
            </div>

            <h2 className="text-4xl md:text-5xl font-bold">
              <span className="bg-gradient-to-r from-white to-white/80 bg-clip-text text-transparent">
                Join the Waitlist
              </span>
            </h2>

            <p className="text-lg text-white/50 max-w-lg mx-auto">
              Be among the first to experience the future of voice AI.
              Get early access and exclusive updates.
            </p>

            {/* Email Form */}
            <motion.form
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto"
              onSubmit={(e) => e.preventDefault()}
            >
              <div className="relative flex-1">
                <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-white/30" />
                <input
                  type="email"
                  placeholder="Enter your email"
                  className="w-full pl-12 pr-4 py-4 rounded-2xl bg-white/5 border border-white/10 text-white placeholder:text-white/30 focus:outline-none focus:border-violet-500/50 focus:ring-2 focus:ring-violet-500/20 transition-all duration-300"
                  required
                />
              </div>
              <button
                type="submit"
                className="px-8 py-4 rounded-2xl bg-gradient-to-r from-violet-600 to-fuchsia-600 hover:from-violet-500 hover:to-fuchsia-500 font-semibold transition-all duration-300 shadow-lg shadow-violet-500/25 hover:shadow-violet-500/40 hover:-translate-y-0.5"
              >
                Join Now
              </button>
            </motion.form>

            {/* Stats */}
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="flex items-center justify-center gap-8 pt-8"
            >
              <div className="text-center">
                <p className="text-3xl font-bold bg-gradient-to-r from-violet-400 to-fuchsia-400 bg-clip-text text-transparent">
                  2,500+
                </p>
                <p className="text-sm text-white/40">Waitlist Members</p>
              </div>
              <div className="w-px h-12 bg-white/10" />
              <div className="text-center">
                <p className="text-3xl font-bold bg-gradient-to-r from-violet-400 to-fuchsia-400 bg-clip-text text-transparent">
                  50K+
                </p>
                <p className="text-sm text-white/40">Calls Handled</p>
              </div>
              <div className="w-px h-12 bg-white/10" />
              <div className="text-center">
                <p className="text-3xl font-bold bg-gradient-to-r from-violet-400 to-fuchsia-400 bg-clip-text text-transparent">
                  99.9%
                </p>
                <p className="text-sm text-white/40">Satisfaction Rate</p>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="relative py-12 border-t border-white/5">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <div className="flex items-center justify-center gap-2 mb-4">
            <div className="w-6 h-6 rounded-lg bg-gradient-to-br from-violet-500 to-fuchsia-500 flex items-center justify-center">
              <Sparkles className="w-3 h-3 text-white" />
            </div>
            <span className="text-lg font-bold text-white/80">Propel AI</span>
          </div>
          <p className="text-sm text-white/40">
            © 2024 Propel AI. All rights reserved.
          </p>
        </div>
      </footer>
    </div>
  )
}
