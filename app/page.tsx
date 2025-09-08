import { Button } from "@/components/ui/button"
import { Card, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { GraduationCap, Users, BarChart3, Shield } from "lucide-react"
import Link from "next/link"
import { LogoutButton } from "@/components/logout-button"
import ActivitySlideshow from '@/components/ActivitySlideshow';
import HeroSection from "@/components/HeroSection"
//import { Footer } from "react-day-picker"
import Footer from '@/components/Footer'
import OurSpeakers from '@/components/OurSpeakers'
import OurTeam from "@/components/OurTeam"


export default function HomePage() {
  return (
    <div className="min-h-screen bg-background dark:bg-gray-950">
      {/* 🔵 Marquee Strip */}
      <div className="bg-green-600 py-2 overflow-hidden whitespace-nowrap">
        <p className="text-white font-semibold animate-marquee inline-block">
          🚨 Registrations are open — please register fast! 🚀
          <a
            href="/register"
            className="ml-4 mr-6 bg-yellow-400 text-black px-3 py-1 rounded-md font-bold hover:bg-yellow-500 transition"
          >
            Register Now
          </a>
          🚨 Registrations are open — please register fast! 🚀
          <a
            href="/register"
            className="ml-4 mr-6 bg-yellow-400 text-black px-3 py-1 rounded-md font-bold hover:bg-yellow-500 transition"
          >
            Register Now
          </a>
        </p>

      </div>

      <div className="container mx-auto px-4 py-10 ">
        <div className="text-center mb-20 ">
          <h1 className="text-5xl md:text-7xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-blue-500 via-purple-500 to-indigo-600 drop-shadow-lg tracking-tight leading-tight">
            Welcome to Ethicraft Club
          </h1>
          <p className="mt-4 text-xl md:text-xl text-slate-600 dark:text-slate-300 max-w-2xl mx-auto leading-relaxed">
            Guided by <strong>Values</strong> and Driven by <strong>Purpose</strong>!
          </p>

          <br />
          <div className="flex justify-center mb-12">
            <div className="w-full max-w-2xl aspect-video rounded-xl overflow-hidden shadow-2xl border border-slate-200 dark:border-slate-700">
              <iframe
                className="w-full h-full"
                src="https://www.youtube.com/embed/p2K-JkkPr5o?si=WCS_mzkaeHi0oYOC"
                title="Ethicraft Club Introduction"
                frameBorder="0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                referrerPolicy="strict-origin-when-cross-origin"
                allowFullScreen
              ></iframe>
            </div>
          </div>
          {/* 🖼️ Slideshow of Past Activities */}
          <div className="relative py-20 bg-gradient-to-b from-white via-slate-50 to-white dark:from-gray-900 dark:via-gray-800 dark:to-gray-900 border-t border-b border-slate-200 dark:border-slate-700 shadow-inner">
            <div className="max-w-4xl mx-auto text-center px-4">
              <h2 className="text-4xl font-serif font-bold text-slate-800 dark:text-white mb-3 tracking-tight">
                Our Past Activities
              </h2>
              <p className="text-slate-600 dark:text-slate-300 text-lg mb-10 italic">
                Glimpses of memorable events conducted by our club
              </p>

              {/* Slideshow component */}
              <div className="rounded-xl shadow-lg overflow-hidden border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-800">
                <ActivitySlideshow />
              </div>
            </div>
          </div>


        </div>
        <HeroSection />



        {/* Features Grid */}


      </div>
      <OurSpeakers />
      <OurTeam />
      <Footer />
    </div>
  )
}
