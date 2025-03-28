import Footer from "@/layout/home/footer/Footer";
import Hero from "@/layout/home/hero/Hero";
import "./Style.css";
import AnimatedSection from "./AnimationText";
import FloatingChatBot from "@/layout/home/hero/FloatingChatBot";


export default function About() {
    return (
      <div className='bodyContainer'>
        <Hero />
        <div className="relative bg-teal-600 bg-opacity-80">
          <div className="relative max-w-7xl mx-auto px-6 pt-32 pb-32 ">
            <h1 className="text-6xl font-sans font-bold pb-4 text-white">
              About Us
            </h1>
            <p className=" text-white/90 text-lg mb-12 max-w-2xl text-justify">
            We bridge academics and industry by empowering students with real-world skills, 
            adaptability, and a self-learning mindset. Beyond technology, we cultivate critical thinking, hands-on experience, 
            and continuous growth, ensuring learners upgrade independently and thrive in evolving careers. 
            We don’t just teach—we create lifelong learners.
            </p>
          </div>
          <div className="absolute bottom-0 left-0 right-0 ">
            <svg className="fill-white" viewBox="0 -2 1439 120" xmlns="http://www.w3.org/2000/svg">
              <path d="M0 120L48 105C96 90 192 60 288 47.5C384 35 480 40 576 55C672 70 768 95 864 100C960 105 1056 90 1152 75C1248 60 1344 45 1392 37.5L1440 30V120H1392C1344 120 1248 120 1152 120C1056 120 960 120 864 120C768 120 672 120 576 120C480 120 384 120 288 120C192 120 96 120 48 120H0Z"/>
            </svg>
          </div>
        </div>
        <div className="relative bg-white ">
          <div className="ps-4 pe-4">
            <AnimatedSection/>
          </div>
          <div>
            
          </div>
          <div>
            <div >
              <div className="grid lg:grid-cols-12 gap-3 container max-w-7xl mx-auto p-4">
                <div className="flex flex-col justify-center col-span-3">
                  <h3 className="text-xl font-bold text-center">Our Vision</h3>
                  <h1 className="text-3xl mt-3 text-center font-bold tracking-lose underline underline-offset-8">
                    Who We Are
                  </h1></div>
                <div className="lg:col-span-9 p-4">
                  <h4 className="text-xl w-lg  mb-4 font-bold tracking-lose">"It is impossible for a man to learn what he thinks he already knows."</h4>
                  <p className="text-xl text-muted-foreground ">
                  
                  </p>
                  <div className="grid lg:col-span-9 gap-4">
                    
                      <p className="lg:text-xl text-md text-muted-foreground text-justify">
                      At Data Pulse Infotech, we are a future-focused edtech platform dedicated to bridging the gap 
                      between academics and industry. Our mission is to empower learners with real-world skills, adaptability, 
                      and a self-learning mindset to thrive in an evolving job market. We focus on understanding individual strengths, 
                      eliminating weaknesses, and fostering continuous learning for students, professionals, and tech enthusiasts.
                       Through industry-driven courses, hands-on projects, and expert mentorship, we create a learning experience that goes beyond textbooks. 
                       career growth, and lifelong learning for a future-ready generation. 
                      </p>
                  </div>
                </div>
              </div>
              <div className="aboutCourse text-white mt-10">
                <div className="bg-teal-600 bg-opacity-70 p-6 lg:p-0 duration-75">
                  <div className="grid gap-6 lg:grid-cols-3 text-md text-start  lg:gap-16 pt-20 pb-20 container max-w-7xl mx-auto">
                    <div className="pt-6 ">
                        <h3 className="text-xl font-bold">Learn From Industry Leaders</h3>
                        <p className="pt-3">
                          Gain real-world expertise from top industry professionals, 
                          bridging the gap between academics and practical skills for career success.
                        </p>     
                    </div>
                    <div className="pt-6">
                      <h3 className="text-xl font-bold">Learn at Your Own Pace</h3>
                      <p className="pt-3">
                        At Data Pulse Infotech, we offer flexible, self-paced learning, allowing you to upgrade skills, adapt, and grow on your own terms. 
                      </p>     
                    </div>
                    <div className="pt-6 ">
                      <h3 className="text-xl font-bold">Professional Certification</h3>
                      <p className="pt-3">
                        Earn industry-recognized certifications from Data Pulse Infotech that validate your skills, enhance your resume, and open doors to exciting career opportunities.
                      </p>     
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        <Footer />
          <FloatingChatBot/>
        </div>
        
        </div>
    );
  }