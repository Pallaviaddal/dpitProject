import CourseCard1 from "@/components/course-card/CourseCard1";
import { Button } from "@/components/ui/button";
import courses from "@/lib/content/courses";
import { ArrowRight } from "lucide-react";
import Link from "next/link";
import React from "react";

const Courses = () => {
  return (
    <div className="relative bg-gray-50">
      <section className="py-10 container max-w-7xl mx-auto">
        <div className="px-5">
          <div className="grid md:gap-12 gap-8 lg:flex items-start">
            <div className=" space-y-4 lg:w-4/6">
              <h2 className="text-lg font-medium text-muted-foreground">Our popular courses</h2>
              <h3 className="text-4xl font-bold tracking-tight">
                Expand your knowledge with our courses
              </h3>
            </div>
            <div className="space-y-10 lg:gap-12 lg:flex">
              <span className="text lg:mt-5 lg:w-6/6 text-muted-foreground text-justify leading-relaxed">
              Master the most in-demand technologies and frameworks in the industry. 
              Our courses cover the latest tools to help you build real-world applications with confidence.
              </span>
            </div>
              <div className="lg:mt-8">
              <Link href="/courses" className="group transition delay-150 no-underline duration-300 ease-in-out hover:-translate-y-0 hover:scale-110 hover:bg-teal-500 flex flex-row bg-orange-500 w-48 text-white px-6 py-3 rounded-full">
                View All Courses
                <ArrowRight className="ml-2 mt-1 h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Link>
              </div>
          </div>
        </div>
        <div className="pt-24 px-10 grid gap-12 lg:grid-cols-3 lg:gap-16">
          {courses.map((course) => (
            <CourseCard1 key={course.id} {...course} />
          ))}
        </div>
      </section>
      
    </div>
  );
};

export default Courses;
