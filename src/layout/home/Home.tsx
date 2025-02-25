import React from "react";
import Hero from "./hero/Hero";
import Courses from "./courses/Courses";
import WhyChooseUs from "./whychooseus/WhyChooseUs";
import Testimonials from "./testimonials/testimonials";
import Footer from "./footer/Footer";
import "./Style.css";
import HeroSlider from "./hero/HeroSlider";

const Home = () => {
  return (
    <div className="bodyContainer">
      <Hero />
      <HeroSlider/>
      <Courses />
      <WhyChooseUs />
      <Testimonials />
      <Footer />
    </div>
  );
};

export default Home;
