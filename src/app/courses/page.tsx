import React from 'react'
import './Style.css'
import Hero from '@/layout/home/hero/Hero';
import CourseCard1 from "@/components/course-card/CourseCard1";
import { Button } from "@/components/ui/button";
import courses from "@/lib/content/courses";
import { ArrowRight } from "lucide-react";
import Footer from '@/layout/home/footer/Footer';

export default function Courses() {
    return (
      <>
        <div className='bodyContainer'>
        <Hero />
        <div className="relative bg-teal-600 bg-opacity-80">
          <div className="relative max-w-7xl mx-auto px-6 pt-32 pb-32">
            <h1 className="text-6xl font-bold text-white mb-6 max-w-2xl">
              All Courses
            </h1>
            <p className=" text-white/90 mb-12 max-w-2xl">
              Unlock your potential with our comprehensive online courses. Learn from industry experts and advance your career with practical skills that matter.
            </p>
          </div>
          <div className="absolute bottom-0 left-0 right-0 ">
            <svg className="fill-gray-50" viewBox="0 -2 1435 120" xmlns="http://www.w3.org/2000/svg">
              <path d="M0 120L48 105C96 90 192 60 288 47.5C384 35 480 40 576 55C672 70 768 95 864 100C960 105 1056 90 1152 75C1248 60 1344 45 1392 37.5L1440 30V120H1392C1344 120 1248 120 1152 120C1056 120 960 120 864 120C768 120 672 120 576 120C480 120 384 120 288 120C192 120 96 120 48 120H0Z"/>
            </svg>
          </div>
        </div>
        <div className="relative bg-gray-50">
          <section className="py-24">
            <div className="container mx-auto px-4">
              <div className="grid gap-12 lg:grid-cols-2 lg:gap-16 items-start">
                <div className="flex-1 space-y-4">
                  <h2 className="text-lg font-medium text-muted-foreground">Our popular courses</h2>
                  <h3 className="text-4xl font-bold tracking-tight">
                    Expand your knowledge with our courses
                  </h3>
                </div>
                <div className="space-y-6">
                  <p className="text text-muted-foreground leading-relaxed">
                    Discover our curated selection of courses designed to elevate your skills and
                    advance your career. From cutting-edge technology to timeless business strategies,
                    our expert-led programs offer practical knowledge and hands-on experience to help
                    you thrive in today&apos;s competitive landscape.
                  </p>
                  <Button size="lg" className="group">
                    View All Courses
                    <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </Button>
                </div>
              </div>
            </div>
            <div className="pt-24 ps-10 pe-10 grid gap-12 lg:grid-cols-3 lg:gap-16">
              {courses.map((course) => (
                <CourseCard1 key={course.id} {...course} />
              ))}
            </div>
          </section>
        </div>
        <Footer />
        </div>
      </>
    );
  }