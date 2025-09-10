"use client";
import React, { useState } from 'react';
import { Linkedin, Twitter, Mail, Github } from 'lucide-react';
import { useToast } from "@/hooks/use-toast";

const OurTeam = () => {
  const [hoveredMember, setHoveredMember] = useState<number | null>(null);
  const { toast } = useToast();

  const teamMembers = [
    {
      id: 1,
      name: "Shailesh More",
      role: "PRESIDENT",
      bio: "Visionary leader who inspires teams, fosters collaboration, and drives innovation to transform ideas into real-world impact.",
      image: "/images/SHAILESH.jpg",
      social: {
        linkedin: "https://www.linkedin.com/in/shailesh-more/",
        twitter: "#",
        email: "shailesh982004@gmail.com"
      }
    },
    {
      id: 2,
      name: "Neeraj Kharde",
      role: "VICE PRESIDENT",
      bio: "Passionate about emerging technologies and very curious about computer networks. I enjoy tackling problems, learning how systems work, and applying solutions that can scale.",
      image: "/images/NEERAJ.jpg",
      social: {
        linkedin: "https://www.linkedin.com/in/neerajkharde/",
        github: "#",
        email: "neerajkharde7@gmail.com"
      }
    },
    {
      id: 3,
      name: "Pranav Joshi",
      role: "DESIGN HEAD",
      bio: "Creative strategist specializing in user experience and brand identity design.",
      image: "/images/PRNAV.jpg",
      social: {
        linkedin: "https://www.linkedin.com/in/pranav-joshi-1180b328b/",
        twitter: "#",
        email: "pranavpjoshi2005@gmail.com"
      }
    },
    {
      id: 4,
      name: "Atharva Nimangare",
      role: "Core Team",
      bio: "Optimizing performance and aligning technology with organizational goals to support strategic decision-making.",
      image: "/images/ATHARVAN.jpg",
      social: {
        linkedin: "https://www.linkedin.com/in/atharv-nimangare-3399a72aa/",
        github: "#",
        email: "atharvnimangare1@gmail.com"
      }
    },
    {
      id: 5,
      name: "Subodh Patil",
      role: "Core Team",
      bio: "Data-driven product strategist focused on user needs and market innovation..",
      image: "/images/SUBODH.jpg",
      social: {
        linkedin: "https://www.linkedin.com/in/subodh-patil-96a15a296/",
        twitter: "#",
        email: "subodhgp123@gmail.com"
      }
    },
    {
      id: 6,
      name: "Atharva shah",
      role: "Technical Head",
      bio: "Focused on innovation, problem-solving, and building impactful solutions.",
      image: "/images/ATHARVA.jpg",
      social: {
        linkedin: "https://www.linkedin.com/in/atharva-shah-915a86324/",
        twitter: "#",
        email: "shahatharva20@gmail.com"
      }
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-400 via-red-500 to-pink-500 dark:from-gray-900 dark:via-gray-800 dark:to-gray-950 py-20 px-4">
      <div className="max-w-7xl mx-auto">
        {/* Header Section */}
        <div className="text-center mb-20">
          <div className="inline-block">
            <h2 className="text-5xl md:text-6xl font-bold bg-gradient-to-r from-blue-700 via-indigo-700 to-purple-700 bg-clip-text text-transparent mb-6 animate-pulse">
              Our Team
            </h2>
            <div className="h-1 w-24 bg-gradient-to-r from-blue-700 to-purple-700 mx-auto rounded-full"></div>
          </div>
          <p className="text-xl text-gray-300 dark:text-gray-400 mt-8 max-w-3xl mx-auto leading-relaxed">
            Meet the brilliant minds behind our success. A diverse team of innovators, creators, and problem-solvers working together to shape the future.
          </p>
        </div>

        {/* Team Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {teamMembers.map((member, index) => (
            <div
              key={member.id}
              className="group relative"
              onMouseEnter={() => setHoveredMember(member.id)}
              onMouseLeave={() => setHoveredMember(null)}
              style={{
                animationDelay: `${index * 0.1}s`
              }}
            >
              {/* Card Container */}
              <div className="relative bg-white/10 backdrop-blur-lg rounded-3xl p-6 border border-white/20 transition-all duration-500 hover:bg-white/20 hover:border-purple-400/50 hover:shadow-2xl hover:shadow-purple-500/25 hover:-translate-y-2 animate-fade-in-up">
                
                {/* Gradient Overlay */}
                <div className="absolute inset-0 bg-gradient-to-br from-purple-500/20 to-pink-500/20 rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                
                {/* Profile Image */}
                <div className="relative mb-6 mx-auto w-32 h-32">
                  <div className="absolute inset-0 bg-gradient-to-br from-purple-400 to-pink-400 rounded-full animate-spin-slow opacity-75 group-hover:opacity-100 transition-opacity duration-500"></div>
                  <div className="absolute inset-1 bg-slate-900 rounded-full"></div>
                  <img
                    src={member.image}
                    alt={member.name}
                    className="absolute inset-2 w-28 h-28 rounded-full object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                  
                  {/* Online Status Indicator */}
                  <div className="absolute bottom-2 right-2 w-4 h-4 bg-green-400 rounded-full border-2 border-slate-900 animate-pulse"></div>
                </div>

                {/* Member Info */}
                <div className="text-center relative z-10">
                  <h3 className="text-2xl font-bold text-white mb-2 group-hover:text-purple-300 transition-colors duration-300">
                    {member.name}
                  </h3>
                  <p className="text-purple-300 font-semibold mb-4 text-lg">
                    {member.role}
                  </p>
                  
                  {/* Bio - appears on hover */}
                  <div className={`overflow-hidden transition-all duration-500 ${hoveredMember === member.id ? 'max-h-24 opacity-100' : 'max-h-0 opacity-0'}`}>
                    <p className="text-gray-300 text-sm leading-relaxed mb-4">
                      {member.bio}
                    </p>
                  </div>

                  {/* Social Links */}
                  <div className="flex justify-center space-x-4">
                    {member.social.linkedin && (
                      <a
                        href={member.social.linkedin}
                        className="p-2 bg-white/10 rounded-full hover:bg-blue-600 transition-all duration-300 hover:scale-110 hover:rotate-12"
                      >
                        <Linkedin size={18} className="text-white" />
                      </a>
                    )}
                    {/* {member.social.twitter && (
                      <a
                        href={member.social.twitter}
                        className="p-2 bg-white/10 rounded-full hover:bg-sky-500 transition-all duration-300 hover:scale-110 hover:rotate-12"
                      >
                        <Twitter size={18} className="text-white" />
                      </a>
                    )}
                    {member.social.github && (
                      <a
                        href={member.social.github}
                        className="p-2 bg-white/10 rounded-full hover:bg-gray-800 transition-all duration-300 hover:scale-110 hover:rotate-12"
                      >
                        <Github size={18} className="text-white" />
                      </a>
                    )} */}
                    {member.social.email && (
                      <a
                        href={`mailto:${member.social.email}`}
                        className="p-2 bg-white/10 rounded-full hover:bg-red-500 transition-all duration-300 hover:scale-110 hover:rotate-12"
                      >
                        <Mail size={18} className="text-white" />
                      </a>
                    )}
                  </div>
                </div>

                {/* Floating particles effect */}
                <div className="absolute top-4 left-4 w-2 h-2 bg-purple-400 rounded-full animate-bounce opacity-60"></div>
                <div className="absolute top-8 right-6 w-1 h-1 bg-pink-400 rounded-full animate-ping opacity-40"></div>
                <div className="absolute bottom-6 left-8 w-1.5 h-1.5 bg-blue-400 rounded-full animate-pulse opacity-50"></div>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="text-center mt-20">
          <div className="inline-block bg-gradient-to-r from-purple-500 to-pink-500 p-8 rounded-3xl transform hover:scale-105 transition-transform duration-300">
            <h3 className="text-2xl font-bold text-white mb-4">Join Our Amazing Team!</h3>
            <p className="text-purple-100 mb-6">We're always looking for talented individuals to join our mission.</p>
            <button 
              className="bg-white text-purple-600 px-8 py-3 rounded-full font-semibold hover:bg-gray-100 transition-colors duration-300 hover:shadow-lg"
              onClick={() => toast({ title: "No openings, try again later." })}
            >
              View Open Positions
            </button>
          </div>
        </div>
      </div>

      <style jsx>{`
        @keyframes fade-in-up {
          from {
            opacity: 0;
            transform: translateY(30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        
        @keyframes spin-slow {
          from {
            transform: rotate(0deg);
          }
          to {
            transform: rotate(360deg);
          }
        }
        
        .animate-fade-in-up {
          animation: fade-in-up 0.6s ease-out forwards;
        }
        
        .animate-spin-slow {
          animation: spin-slow 8s linear infinite;
        }
      `}</style>
    </div>
  );
};

export default OurTeam;

/*
 */