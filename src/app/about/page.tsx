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
            <h1 className="text-6xl font-bold text-white mb-6 max-w-2xl">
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
                  <h3 className="text-md font-bold text-center">Our Vision</h3>
                  <h1 className="text-3xl mt-3 text-center font-bold tracking-lose underline underline-offset-8">
                    Who We Are
                  </h1></div>
                <div className="lg:col-span-9 p-4">
                  <h4 className="text-xl w-lg  mb-4 font-bold tracking-lose">"It is impossible for a man to learn what he thinks he already knows."</h4>
                  <p className="text-md text-muted-foreground ">
                  Lorem ipsum dolor sit amet, consectetur adipisicing elit, sed do 
                  eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim.
                  </p>
                  <div className="grid lg:col-span-9 gap-4">
                    
                      <p className="text-md text-muted-foreground text-justify">
                        Lorem ipsum dolor sit amet, consectetur adipisicing elit, 
                        sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. 
                        Ut enim ad minim veniam, quis nostrud exercitation ullamco 
                        laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor 
                        in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. 
                        Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum. 
                        Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque laudantium, totam rem aperiam,
                        eaque ipsa quae ab illo inventore veritatis et quasi architecto beatae vitae dicta sunt explicabo. 
                        Nemo enim ipsam voluptatem quia voluptas.
                      </p>
                  </div>
                </div>
              </div>
              <div className="aboutCourse text-white mt-10 ">
                <div className="bg-teal-600 bg-opacity-70">
                  <div className="grid gap-6 lg:grid-cols-3 text-center  lg:gap-16 pt-20 pb-20 container max-w-7xl mx-auto">
                    <div className="pt-4 ">
                        <h3 className="text-md font-bold">Learn From Industry Leaders</h3>
                        <p>
                          Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ut elit tellus, luctus nec ullamcorper.
                        </p>     
                    </div>
                    <div className="pt-4">
                      <h3 className="text-md font-bold">Learn at Your Own Pace</h3>
                      <p>
                        Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ut elit tellus, luctus nec ullamcorper.
                      </p>     
                    </div>
                    <div className="pt-4 ">
                      <h3 className="text-md font-bold">Professional Certification</h3>
                      <p>
                        Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ut elit tellus, luctus nec ullamcorper.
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