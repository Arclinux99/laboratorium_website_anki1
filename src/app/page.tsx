import { Navbar } from "@/components/Navbar"
import { Hero } from "@/components/Hero"
import { Solutions } from "@/components/Solutions"
import { Technology } from "@/components/Technology"
import { Footer } from "@/components/Footer"

export default function Home() {
  return (
    <div className="min-h-screen bg-white font-sans selection:bg-green-100 selection:text-green-900">
      <Navbar />
      <main>
        <Hero />
        <Solutions />
        <Technology />
        
        {/* Call to Action Section */}
        <section className="py-24 bg-green-600 text-white">
          <div className="container mx-auto px-6 text-center">
            <h2 className="text-3xl md:text-5xl font-bold mb-8">Ready to start your sustainability journey?</h2>
            <p className="text-xl text-green-50 mb-10 max-w-2xl mx-auto">
              Join hundreds of companies already using Ankal to manage their environmental impact and contribute to a greener planet.
            </p>
            <div className="flex flex-col sm:flex-row justify-center gap-4">
              <button className="bg-white text-green-600 font-bold py-4 px-8 rounded-full hover:bg-gray-100 transition-all text-lg">
                Schedule a Demo
              </button>
              <button className="border-2 border-white text-white font-bold py-4 px-8 rounded-full hover:bg-white hover:text-green-600 transition-all text-lg">
                Contact Sales
              </button>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  )
}
