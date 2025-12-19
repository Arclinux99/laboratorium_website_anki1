"use client"

import { Button } from "@/components/ui/button"
import { motion } from "framer-motion"
import Image from "next/image"

export function Hero() {
  return (
    <section className="relative min-h-screen flex items-center pt-20 overflow-hidden bg-green-950">
      {/* Background Image/Overlay */}
      <div className="absolute inset-0 z-0">
        <Image 
          src="https://images.unsplash.com/photo-1473448912268-2022ce9509d8?q=80&w=2041&auto=format&fit=crop" 
          alt="Lush forest" 
          fill
          className="object-cover opacity-40"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-b from-green-950/60 via-green-950/40 to-green-950" />
      </div>

      <div className="container mx-auto px-6 relative z-10 text-white">
        <div className="max-w-4xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h1 className="text-5xl md:text-7xl font-bold leading-[1.1] mb-6">
              Empowering Businesses <br />
              <span className="text-green-400">for Climate Action</span>
            </h1>
            <p className="text-xl md:text-2xl text-gray-200 mb-10 max-w-2xl leading-relaxed">
              End-to-end carbon management system to help you measure, manage, and reduce your environmental impact with transparency and precision.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Button size="lg" className="bg-green-500 hover:bg-green-600 text-white text-lg px-8 py-6 rounded-full transition-all hover:scale-105">
                Get Started
              </Button>
              <Button size="lg" variant="outline" className="border-white text-white hover:bg-white hover:text-green-950 text-lg px-8 py-6 rounded-full transition-all">
                Learn More
              </Button>
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5, duration: 1 }}
            className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-8 border-t border-white/10 pt-10"
          >
            {[
              { label: "Trees Planted", value: "1.5M+" },
              { label: "Carbon Offset", value: "250K Tons" },
              { label: "Project Areas", value: "120+" },
              { label: "Partners", value: "300+" },
            ].map((stat, i) => (
              <div key={i}>
                <div className="text-3xl font-bold text-green-400 mb-1">{stat.value}</div>
                <div className="text-sm text-gray-300 uppercase tracking-wider">{stat.label}</div>
              </div>
            ))}
          </motion.div>
        </div>
      </div>
      
      {/* Decorative element */}
      <div className="absolute bottom-0 right-0 w-1/3 h-1/3 bg-green-500/10 blur-[120px] rounded-full -translate-x-1/4 translate-y-1/4" />
    </section>
  )
}
