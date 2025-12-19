"use client"

import Link from "next/link"
import { Facebook, Twitter, Instagram, Linkedin, Mail, Phone, MapPin } from "lucide-react"

export function Footer() {
  return (
    <footer className="bg-green-950 text-white pt-20 pb-10">
      <div className="container mx-auto px-6">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          <div>
            <Link href="/" className="flex items-center gap-2 mb-6">
              <div className="w-10 h-10 bg-green-500 rounded-full flex items-center justify-center">
                <div className="w-5 h-5 bg-white rounded-full translate-x-1 -translate-y-1 opacity-80" />
              </div>
              <span className="text-2xl font-bold tracking-tight">Ankal</span>
            </Link>
            <p className="text-gray-400 mb-6 leading-relaxed">
              Accelerating the transition to a net-zero future through technology, transparency, and nature-based solutions.
            </p>
            <div className="flex gap-4">
              <Link href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-green-500 transition-colors">
                <Linkedin size={20} />
              </Link>
              <Link href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-green-500 transition-colors">
                <Instagram size={20} />
              </Link>
              <Link href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-green-500 transition-colors">
                <Twitter size={20} />
              </Link>
              <Link href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-green-500 transition-colors">
                <Facebook size={20} />
              </Link>
            </div>
          </div>

          <div>
            <h4 className="text-lg font-bold mb-6">Solutions</h4>
            <ul className="space-y-4 text-gray-400">
              <li><Link href="#" className="hover:text-green-400 transition-colors">MRV & Analytics</Link></li>
              <li><Link href="#" className="hover:text-green-400 transition-colors">Field Monitoring</Link></li>
              <li><Link href="#" className="hover:text-green-400 transition-colors">Carbon Offset</Link></li>
              <li><Link href="#" className="hover:text-green-400 transition-colors">Sustainability API</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-bold mb-6">Company</h4>
            <ul className="space-y-4 text-gray-400">
              <li><Link href="#" className="hover:text-green-400 transition-colors">About Us</Link></li>
              <li><Link href="#" className="hover:text-green-400 transition-colors">Our Projects</Link></li>
              <li><Link href="#" className="hover:text-green-400 transition-colors">Careers</Link></li>
              <li><Link href="#" className="hover:text-green-400 transition-colors">Contact</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-bold mb-6">Contact Us</h4>
            <ul className="space-y-4 text-gray-400">
              <li className="flex gap-3 items-start">
                <MapPin className="text-green-500 shrink-0" size={20} />
                <span>Jakarta, Indonesia</span>
              </li>
              <li className="flex gap-3 items-center">
                <Phone className="text-green-500 shrink-0" size={20} />
                <span>+62 21 1234 5678</span>
              </li>
              <li className="flex gap-3 items-center">
                <Mail className="text-green-500 shrink-0" size={20} />
                <span>info@ankal.com</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-white/10 pt-10 flex flex-col md:flex-row justify-between items-center gap-4 text-gray-500 text-sm">
          <p>© 2024 Ankal. All rights reserved.</p>
          <div className="flex gap-8">
            <Link href="#" className="hover:text-white transition-colors">Privacy Policy</Link>
            <Link href="#" className="hover:text-white transition-colors">Terms of Service</Link>
          </div>
        </div>
      </div>
    </footer>
  )
}
