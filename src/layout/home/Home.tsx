import React from "react";
import Hero from "./hero/Hero";
import Courses from "./courses/Courses";
import WhyChooseUs from "./whychooseus/WhyChooseUs";
import Testimonials from "./testimonials/testimonials";
import Footer from "./footer/Footer";

const Home = () => {
  return (
    <div>
      <Hero />
      <Courses />
      <WhyChooseUs />
      <Testimonials />
      <Footer />
    </div>
  );
};

export default Home;
