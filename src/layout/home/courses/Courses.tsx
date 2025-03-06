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
        <div className="p-5">
          <div className="grid gap-12 lg:grid-cols-2 lg:gap-16 items-start">
            <div className="flex-1 space-y-4">
              <h2 className="text-lg font-medium text-muted-foreground">Our popular courses</h2>
              <h3 className="text-4xl font-bold tracking-tight">
                Expand your knowledge with our courses
              </h3>
            </div>
            <div className="space-y-6">
              <p className="text text-muted-foreground  leading-relaxed">
                Discover our curated selection of courses designed to elevate your skills and
                advance your career. From cutting-edge technology to timeless business strategies,
                our expert-led programs offer practical knowledge and hands-on experience to help
                you thrive in today&apos;s competitive landscape.
              </p>
              <Link href="/courses" className="group transition delay-150 duration-300 ease-in-out hover:-translate-y-0 hover:scale-110 hover:bg-teal-500 flex flex-row bg-orange-500 w-48 text-white px-6 py-2 rounded-full  transition-colors duration-200">
                View All Courses
                <ArrowRight className="ml-2 mt-1 h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Link>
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
  );
};

export default Courses;
