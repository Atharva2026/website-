'use client'

import React from 'react'
import Link from 'next/link'
import { Span } from 'next/dist/trace'
const HeroSection = () => {
  return (
    <>
      <section className="bg-rose-500 py-16 text-center rounded-xl">
        <div className="max-w-4xl mx-auto px-6">
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-6 leading-tight">
            Over <span className="text-gray-900">400 students</span> registered last year
          </h1>

          <p className="text-xl md:text-2xl font-medium text-white/90 mb-10">
            Registration has started 🚀 Please register as soon as possible!!! 🤩
          </p>

          <Link href="/register">
            <button className="bg-white text-cyan-600 px-8 py-3 rounded-full font-semibold text-lg hover:bg-gray-100 transition-colors shadow-md">
              Register Now
            </button>
          </Link>
        </div>
      </section>

      {/* WATCH THE DEMO */}
      <div className="bg-gray-900 py-4 rounded-xl">
        <div className="text-center">
          <button className="text-orange-400 hover:text-orange-300 font-semibold text-lg transition-colors"
            onClick = {() => window.open("/How_To_Register.pdf", "_blank")}
          >
            How to register ?
          </button>
        </div>
      </div>
    </>
  )
}

export default HeroSection
