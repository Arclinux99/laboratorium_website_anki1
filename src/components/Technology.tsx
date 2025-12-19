"use client"

import { motion } from "framer-motion"
import { Cpu, Globe, Database, Leaf } from "lucide-react"
import Image from "next/image"

const features = [
  {
    title: "AI & Machine Learning",
    description: "Our proprietary algorithms analyze satellite imagery and field data to predict growth and carbon sequestration with high accuracy.",
    icon: Cpu,
  },
  {
    title: "IoT & Remote Sensing",
    description: "Real-time monitoring using advanced IoT sensors that track soil health, air quality, and tree growth parameters directly from the field.",
    icon: Database,
  },
  {
    title: "Satellite Monitoring",
    description: "Global monitoring through high-resolution satellite data, providing transparent and verifiable evidence of reforestation progress.",
    icon: Globe,
  },
  {
    title: "Biodiversity Tracking",
    description: "We don't just plant trees; we restore ecosystems. Our technology tracks species diversity to ensure long-term ecological resilience.",
    icon: Leaf,
  },
]

export function Technology() {
  return (
    <section id="technology" className="py-24 bg-zinc-50 overflow-hidden">
      <div className="container mx-auto px-6">
        <div className="flex flex-col lg:flex-row items-center gap-16">
          <motion.div 
            className="lg:w-1/2"
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">Driven by Advanced <br /><span className="text-green-600">Sustainability Technology</span></h2>
            <p className="text-gray-600 text-lg mb-8 leading-relaxed">
              Ankal combines high-tech monitoring with community-led initiatives. Our platform ensures that every climate action is measurable, verifiable, and permanent.
            </p>
            
            <div className="space-y-6">
              {features.map((feature, i) => (
                <div key={i} className="flex gap-4">
                  <div className="mt-1">
                    <feature.icon className="text-green-600 w-6 h-6" />
                  </div>
                  <div>
                    <h4 className="font-bold text-gray-900 mb-1">{feature.title}</h4>
                    <p className="text-gray-600 text-sm leading-relaxed">{feature.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
          
          <motion.div 
            className="lg:w-1/2 relative"
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <div className="relative z-10 rounded-2xl overflow-hidden shadow-2xl aspect-[4/3]">
              <Image 
                src="https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?q=80&w=2026&auto=format&fit=crop" 
                alt="Technology in nature" 
                fill
                className="object-cover"
              />
            </div>
            {/* Decorative circles */}
            <div className="absolute -top-10 -right-10 w-40 h-40 bg-green-200 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-blob" />
            <div className="absolute -bottom-10 -left-10 w-40 h-40 bg-blue-200 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-blob animation-delay-2000" />
            </motion.div>
          </div>
        </div>
      </section>
    )
  }

