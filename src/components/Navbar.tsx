"use client"

import Link from "next/link"
import { Button } from "@/components/ui/button"
import { useState, useEffect } from "react"
import { Menu, X } from "lucide-react"

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false)
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50)
    }
    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${isScrolled ? "bg-white/80 backdrop-blur-md border-b shadow-sm py-3" : "bg-transparent py-5"}`}>
      <div className="container mx-auto px-6 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2">
          <div className="w-10 h-10 bg-green-600 rounded-full flex items-center justify-center">
            <div className="w-5 h-5 bg-white rounded-full translate-x-1 -translate-y-1 opacity-80" />
          </div>
          <span className={`text-2xl font-bold tracking-tight ${isScrolled ? "text-green-800" : "text-white"}`}>Ankal</span>
        </Link>

        {/* Desktop Menu */}
        <div className={`hidden md:flex items-center gap-8 font-medium ${isScrolled ? "text-gray-600" : "text-white/90"}`}>
          <Link href="#solutions" className="hover:text-green-500 transition-colors">Solutions</Link>
          <Link href="#technology" className="hover:text-green-500 transition-colors">Technology</Link>
          <Link href="#impact" className="hover:text-green-500 transition-colors">Impact</Link>
          <Link href="#about" className="hover:text-green-500 transition-colors">About Us</Link>
          <Button variant={isScrolled ? "default" : "secondary"} className={isScrolled ? "bg-green-600 hover:bg-green-700 text-white" : "bg-white text-green-700 hover:bg-gray-100"}>
            Contact Us
          </Button>
        </div>

        {/* Mobile Toggle */}
        <button className="md:hidden" onClick={() => setIsMenuOpen(!isMenuOpen)}>
          {isMenuOpen ? <X className={isScrolled ? "text-black" : "text-white"} /> : <Menu className={isScrolled ? "text-black" : "text-white"} />}
        </button>
      </div>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="md:hidden bg-white absolute top-full left-0 right-0 border-b shadow-lg py-6 flex flex-col items-center gap-4 text-gray-800 animate-in fade-in slide-in-from-top-4 duration-300">
          <Link href="#solutions" onClick={() => setIsMenuOpen(false)}>Solutions</Link>
          <Link href="#technology" onClick={() => setIsMenuOpen(false)}>Technology</Link>
          <Link href="#impact" onClick={() => setIsMenuOpen(false)}>Impact</Link>
          <Link href="#about" onClick={() => setIsMenuOpen(false)}>About Us</Link>
          <Button className="bg-green-600 hover:bg-green-700 text-white w-4/5">Contact Us</Button>
        </div>
      )}
    </nav>
  )
}
