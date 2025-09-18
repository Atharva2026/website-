'use client'

import React from 'react'

interface Speaker {
  name: string
  role: string
  credentials: string
  photo?: string   // 👈 added photo path (relative to public folder)
  highlight?: boolean
}

interface SpeakerCardProps {
  speaker: Speaker
  index: number
}

const OurSpeakers = () => {
  const technicalFaculty: Speaker[] = [
    {
      name: "Mr. Niranjan Pendharkar",
      role: "Google",
      credentials: "ME. IISC Bangalore | BE. VNIT Nagpur",
      photo: "/speakers/NiranjanPendharkar.jpg",
      highlight: true
    },
    {
      name: "Mr. Shantanu Velankar",
      role: "Lead Design Engineer at Cadence Design Systems",
      credentials: "BITS Pilani",
      photo: "/speakers/ShantanuVelankar.jpg",
      highlight: true
    },
    {
      name: "Dr. Amber Sayal",
      role: "Client Partner @ Tata Consultancy Services",
      credentials: "Ph.D. IIFT",
      photo: "/speakers/AmberSayal.jpg",   // 👈 put your file in public/speakers/
      highlight: true
    },
    {
      name: "Mr. Amarjit Gupta",
      role: "Senior Manager, R&D @ VMware",
      credentials: "CSE @ IIT KGP",
      photo: "/speakers/AmarjitGupta.jpg",
      highlight: true
    },
    {
      name: "Mr. Aman Jain",
      role: "Senior Staff Engineer at Seagate Technology",
      credentials: "IIT KGP",
      photo: "/speakers/AmanJain.jpg",
      highlight: true
    },
    {
      name: "Mr. Amal M Das",
      role: "CEO @ ARJUNA Group Trust",
      credentials: "IIT KGP",
      photo: "/speakers/AmalDas.jpg",
      highlight: true
    },
    {
      name: "Mr. K S Subramanyam",
      role: "Lead Design Engineer at Cadence Design Systems",
      credentials: "NIT Rourkela",
      photo: "/speakers/KSubramanyam.jpg",
      highlight: true
    },
    {
      name: "Mr. Anand Patil",
      role: "General Manager @ Persistent",
      credentials: "SAFe 4 agilist | ICP-ACC | PMP | CSQA | CSM | CBAP",
      photo: "/speakers/AnandPatil.jpg",
      highlight: true
    }, 
    {
      name: "Mr. Milind Ankleshwar",
      role: "Course Trainer & Syllabus Designer (SPPU)",
      credentials: "Founder Director, Mass Technologies",
      photo: "/speakers/image.png",
      highlight: true
    }
  ]

  const guestFaculty: Speaker[] = [] // none extra from images

  const SpeakerCard: React.FC<SpeakerCardProps> = ({ speaker, index }) => (
    <div
      className={`group relative bg-white dark:bg-slate-800 rounded-2xl p-6 shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 ${
        speaker.highlight
          ? 'ring-2 ring-cyan-500 bg-gradient-to-br from-white to-cyan-50 dark:from-slate-700 dark:to-cyan-900/20'
          : 'dark:border-slate-700'
      }`}
    >
      {/* Card Number */}
      <div className="absolute -top-3 -left-3 w-8 h-8 bg-cyan-500 text-white rounded-full flex items-center justify-center text-sm font-bold">
        {index + 1}
      </div>

      {/* Highlight Badge */}
      {speaker.highlight && (
        <div className="absolute -top-2 -right-2 w-4 h-4 bg-orange-400 rounded-full animate-pulse"></div>
      )}

      <div className="space-y-3 text-center">
        {/* Speaker Photo */}
        {speaker.photo && (
          <img
            src={speaker.photo}
            alt={speaker.name}
            className="w-28 h-28 rounded-full mx-auto object-cover border-2 border-cyan-500 shadow-md"
          />
        )}

        {/* Name */}
        <h3 className="text-xl font-bold text-gray-900 dark:text-white group-hover:text-cyan-600 transition-colors">
          {speaker.name}
        </h3>

        {/* Role */}
        <p className="text-cyan-600 font-semibold text-lg">{speaker.role}</p>

        {/* Credentials */}
        <p className="text-gray-600 dark:text-gray-300 text-sm leading-relaxed">
          {speaker.credentials}
        </p>
      </div>

      {/* Hover Effect Overlay */}
      <div className="absolute inset-0 bg-gradient-to-r from-cyan-500/5 to-blue-500/5 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 dark:from-cyan-900/10 dark:to-blue-900/10"></div>
    </div>
  )

  return (
    <section className="bg-gray-50 dark:bg-gray-950 py-20 relative overflow-hidden">
      {/* Background Decoration */}
      <div className="absolute inset-0 bg-gradient-to-br from-cyan-50 to-blue-50 dark:from-gray-900 dark:to-gray-800"></div>
      <div className="absolute top-0 right-0 w-96 h-96 bg-cyan-500/10 rounded-full blur-3xl"></div>
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl"></div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-5xl md:text-6xl font-bold text-gray-900 dark:text-white mb-6">
            Our <span className="text-cyan-500">Speakers</span>
          </h2>
          <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
            Learn from industry experts and distinguished academicians who bring years of experience and expertise to guide your learning journey.
          </p>
        </div>

        {/* Technical Courses Faculty */}
        <div className="mb-20">
          <div className="flex items-center justify-center mb-12">
            <div className="bg-gradient-to-r from-cyan-500 to-blue-600 text-white px-8 py-4 rounded-full">
              <h3 className="text-2xl font-bold">Technical Courses Faculty</h3>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {technicalFaculty.map((speaker, index) => (
              <SpeakerCard key={index} speaker={speaker} index={index} />
            ))}
          </div>
        </div>

        {/* Guest Faculty */}
        {guestFaculty.length > 0 && (
          <div>
            <div className="flex items-center justify-center mb-12">
              <div className="bg-gradient-to-r from-orange-500 to-red-600 text-white px-8 py-4 rounded-full">
                <h3 className="text-2xl font-bold">
                  Guest Faculty for Personality Development
                </h3>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {guestFaculty.map((speaker, index) => (
                <SpeakerCard key={index} speaker={speaker} index={index} />
              ))}
            </div>
          </div>
        )}

        {/* Footer Note */}
        <div className="text-center mt-16">
          <div className="inline-flex items-center bg-white dark:bg-slate-800 rounded-full px-8 py-4 shadow-lg">
            <span className="text-gray-600 dark:text-gray-300 text-lg">
              ...and many other{' '}
              <span className="font-semibold text-cyan-600">
                eminent personalities
              </span>
            </span>
            <div className="ml-3 flex space-x-1">
              <div className="w-2 h-2 bg-cyan-500 rounded-full animate-bounce"></div>
              <div
                className="w-2 h-2 bg-cyan-500 rounded-full animate-bounce"
                style={{ animationDelay: '0.1s' }}
              ></div>
              <div
                className="w-2 h-2 bg-cyan-500 rounded-full animate-bounce"
                style={{ animationDelay: '0.2s' }}
              ></div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default OurSpeakers
