"use client"

import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { BarChart3, Tablet, Heart, Code2 } from "lucide-react"
import { motion } from "framer-motion"

const solutions = [
  {
    title: "MRV & Analytics",
    description: "Comprehensive platform for carbon tracking and reforestation monitoring with advanced analytics and real-time dashboards.",
    icon: BarChart3,
    color: "bg-blue-100 text-blue-600",
  },
  {
    title: "Field Monitoring App",
    description: "Mobile application enabling offline data collection and real-time IoT sensor integration for seamless field monitoring.",
    icon: Tablet,
    color: "bg-green-100 text-green-600",
  },
  {
    title: "Climate Contribution",
    description: "Flexible tool allowing brands to build branded apps or sites for carbon impact tracking and transparent tree purchases.",
    icon: Heart,
    color: "bg-red-100 text-red-600",
  },
  {
    title: "Enterprise API",
    description: "Integrate Ankal's sustainability features seamlessly into your own applications with our powerful and secure API.",
    icon: Code2,
    color: "bg-purple-100 text-purple-600",
  },
]

export function Solutions() {
  return (
    <section id="solutions" className="py-24 bg-white">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Our Core Solutions</h2>
          <p className="text-gray-600 max-w-2xl mx-auto text-lg">
            We provide the tools and technology you need to manage your environmental impact effectively and transparently.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {solutions.map((solution, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
            >
              <Card className="h-full border-none shadow-sm hover:shadow-md transition-shadow">
                <CardHeader>
                  <div className={`w-12 h-12 rounded-lg ${solution.color} flex items-center justify-center mb-4`}>
                    <solution.icon size={24} />
                  </div>
                  <CardTitle className="text-xl">{solution.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription className="text-gray-600 text-base leading-relaxed">
                    {solution.description}
                  </CardDescription>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
