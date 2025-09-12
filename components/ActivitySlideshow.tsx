'use client';

import { useEffect, useState } from 'react';
import Image from 'next/image';

const images = [
  { src: '/activities/activity1.jpg', alt: 'Club activity 1' },
  { src: '/activities/activity2.jpg', alt: 'Club activity 2' },
  { src: '/activities/activity3.jpg', alt: 'Club activity 3' },
  { src: '/activities/activity4.jpg', alt: 'Club activity 4' },
  { src: '/activities/activity5.jpg', alt: 'Club activity 5' },
  { src: '/activities/activity6.jpg', alt: 'Club activity 6' },
  { src: '/activities/activity7.jpg', alt: 'Club activity 7' },
  { src: '/activities/activity8.jpg', alt: 'Club activity 8' },
  { src: '/activities/activity9.jpg', alt: 'Club activity 9' },
  { src: '/activities/activity10.jpg', alt: 'Club activity 10' },
  { src: '/activities/activity11.jpg', alt: 'Club activity 11' },
  { src: '/activities/activity12.jpg', alt: 'Club activity 12' },
  { src: '/activities/activity13.jpg', alt: 'Club activity 13' },
  { src: '/activities/activity14.jpg', alt: 'Club activity 14' },
  { src: '/activities/activity15.jpg', alt: 'Club activity 15' },
  { src: '/activities/activity16.jpg', alt: 'Club activity 16' },
  { src: '/activities/activity17.jpg', alt: 'Club activity 17' }
  




];

export default function ActivitySection() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setIndex((prevIndex) => (prevIndex + 1) % images.length);
    }, 4000);

    return () => clearInterval(timer);
  }, []);

  return (
    <div className="px-6 py-10 max-w-7xl mx-auto">
      
      <div className="flex flex-col md:flex-row gap-8 items-start">
        {/* Slideshow Left */}
        <div className="relative w-full md:w-[65%] h-[400px] overflow-hidden rounded-2xl shadow-xl">
          {images.map((img, i) => (
            <div
              key={i}
              className={`absolute inset-0 transition-opacity duration-1000 ease-in-out transform 
                ${i === index ? 'opacity-100 scale-100 z-10' : 'opacity-0 scale-105 z-0'}`}
            >
              <Image
                src={img.src}
                alt={img.alt}
                fill
                className="object-cover rounded-2xl"
                priority={i === 0}
              />
            </div>
          ))}
          {/* Navigation Buttons */}
          <button
            onClick={() => setIndex((prevIndex) => (prevIndex - 1 + images.length) % images.length)}
            className="absolute left-4 top-1/2 -translate-y-1/2 bg-black bg-opacity-50 text-white p-3 rounded-full z-20 hover:bg-opacity-75 transition-all"
          >
            &lt;
          </button>
          <button
            onClick={() => setIndex((prevIndex) => (prevIndex + 1) % images.length)}
            className="absolute right-4 top-1/2 -translate-y-1/2 bg-black bg-opacity-50 text-white p-3 rounded-full z-20 hover:bg-opacity-75 transition-all"
          >
            &gt;
          </button>
        </div>

        {/* Vision Cards Right */}
       <div className="md:w-1/2 w-full flex flex-col gap-6 h-full py-10">
  <div className="flex-1 bg-white bg-opacity-70 backdrop-blur-md rounded-2xl p-6 shadow-xl border border-blue-300 transition-transform duration-500 hover:scale-[1.02] hover:shadow-2xl">
    <h3 className="text-xl font-extrabold text-blue-700 mb-3">Skill-Building Workshops</h3>
    <p className="text-gray-700 leading-relaxed">
      Interactive sessions conducted by experts to boost practical learning.
    </p>
  </div>

  <div className="flex-1 bg-white bg-opacity-70 backdrop-blur-md rounded-2xl p-6 shadow-xl border border-purple-300 transition-transform duration-500 hover:scale-[1.02] hover:shadow-2xl">
    <h3 className="text-xl font-extrabold text-purple-700 mb-3">Community Engagement</h3>
    <p className="text-gray-700 leading-relaxed">
      Events that foster collaboration and creativity among students.
    </p>
        </div>
    </div>


      </div>
    </div>
  );
}
