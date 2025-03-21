import React from 'react'
import {  PlayCircle } from 'lucide-react';
import './Style.css'
import Link from 'next/link';
function HeroSlider() {
  return (
    <>
      <div className="relative bg-teal-600 bg-opacity-80">
      <div className="relative  max-w-7xl mx-auto px-6 pt-20 pb-32">
        <div className="flex items-center space-x-2 mb-8">
          <PlayCircle className="text-orange-500 h-6 w-6" />
          <span className="text-white font-medium">ON-DEMAND VIDEO TRAINING</span>
        </div>
        <h1 className="text-4xl font-bold text-white mb-6 max-w-2xl">
          Learn Software Skills Anytime, Anywhere | DataPulse Info Tech
        </h1>
        <p className="text-xl text-white/90 mb-12 max-w-xl">
        Join DataPulse Info Tech to master software skills online or offline. Learn from industry experts and build a future-proof career.
        </p>
        <div className="flex space-x-4 mb-10">
          <button className="bg-orange-500 text-sm/8 text-white px-2 py-2 lg:px-8 lg:py-3 rounded-xl lg:rounded-full hover:bg-teal-600 transition-colors">
            START COURSE
          </button>
          <Link href="/courses" className="border-2 text-sm/8 px-2 py-2 border-white text-white  lg:px-8 lg:py-3 rounded-xl lg:rounded-full hover:bg-white/10 hover:text-white transition-colors">
            ALL COURSES
          </Link>
        </div>
      </div>
      <div className="absolute bottom-0 left-0 right-0 pt-4">
        <svg className="fill-gray-50" viewBox="  0 -3 1439 120" xmlns="http://www.w3.org/2000/svg">
          <path d="M0 120L48 105C96 90 192 60 288 47.5C384 35 480 40 576 55C672 70 768 95 864 100C960 105 1056 90 1152 75C1248 60 1344 45 1392 37.5L1440 30V120H1392C1344 120 1248 120 1152 120C1056 120 960 120 864 120C768 120 672 120 576 120C480 120 384 120 288 120C192 120 96 120 48 120H0Z"/>
        </svg>
      </div>
    </div>
    </>
  )
}

export default HeroSlider