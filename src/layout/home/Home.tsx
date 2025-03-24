import React from "react";
import Hero from "./hero/Hero";
import Courses from "./courses/Courses";
import WhyChooseUs from "./whychooseus/WhyChooseUs";
import Testimonials from "./testimonials/testimonials";
import Footer from "./footer/Footer";
import "./Style.css";
import HeroSlider from "./hero/HeroSlider";
import CourseIcons from "./courses/CourseIcons";
import Details from "./details/details";

function Home() {
  return (
    <div className="bodyContainer">
      <Hero />
      <HeroSlider />
      <CourseIcons/>
      <WhyChooseUs />
      <Courses />
      {/* <Details /> */}
      <Testimonials />
     
    </div>
  );
}

export default Home;
