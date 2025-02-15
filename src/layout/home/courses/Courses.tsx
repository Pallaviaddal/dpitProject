import CourseCard1 from "@/components/course-card/CourseCard1";
import { Button } from "@/components/ui/button";
import courses from "@/lib/content/courses";
import { ArrowRight } from "lucide-react";
import React from "react";

const Courses = () => {
  return (
    <div className="container max-w-7xl mx-auto">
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
        <div className="flex gap-5 justify-between pt-24">
          {courses.map((course) => (
            <CourseCard1 key={course.id} {...course} />
          ))}
        </div>
      </section>
    </div>
  );
};

export default Courses;
