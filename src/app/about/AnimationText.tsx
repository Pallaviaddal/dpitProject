"use client";
import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";

const MultiAnimation = () => {
  const { ref: ref1, inView: inView1 } = useInView({ triggerOnce: true, threshold: 0.2 });
  const { ref: ref2, inView: inView2 } = useInView({ triggerOnce: true, threshold: 0.2 });

  return (
    <div className="space-y-10">
      {/* Slide in from Left */}
      <motion.div
        ref={ref1}
        initial={{ opacity: 0, x: -100 }}
        animate={inView1 ? { opacity: 1, x: 0 } : { opacity: 0, x: -100 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="grid gap-6 py-10 lg:grid-cols-2 lg:gap-12 container max-w-7xl mx-auto "
      >
        <div className="text-4xl  font-bold flex flex-col justify-center tracking-tight  underline underline-offset-8">
        <h1>What We're All About</h1>
    </div>
    <div className="">
        <p className="text-md text-muted-foreground text-justify">
        At Data Pulse Infotech, we believe in unlocking the full potential of every learner—be it students, professionals, or tech enthusiasts. We focus on strengthening skills, eliminating weaknesses, and fostering a lifelong learning mindset. 
        Our goal is to empower individuals to adapt, evolve, and stay ahead in the ever-changing tech landscape
        </p>
    </div>
      </motion.div>

      {/* Fade-in with Scale */}
      <motion.div
        ref={ref2}
        initial={{ opacity: 0, scale: 0.8 }}
        animate={inView2 ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.8 }}
        transition={{ duration: 0.8, ease: "easeOut", delay: 0.3 }}
        className="grid gap-6 lg:grid-cols-2 py-10 lg:gap-12 container max-w-7xl mx-auto"
      >
       <div className="">
              <img src="https://thescalers.com/wp-content/uploads/2022/08/Software-engineers-are-in-the-US.jpg" className="bg-cyan-300 shadow-xl hover:hue-rotate-15 hover:shadow-blue-300/60 drop-shadow-[0_35px_35px_rgba(0,0,0,0.25)]" alt="about us" />
            </div>
            <div className=" flex flex-col justify-center ">
              <h5 className="text-3xl font-bold tracking-tight pb-5 mt-5 underline underline-offset-8 ">Learn Something Every Day</h5>
              <p className="text-md text-muted-foreground leading-relaxed">
                At Data Pulse Infotech, we believe that growth comes from continuous learning. 
                Every day is an opportunity to explore, adapt, and upgrade your skills. Whether you're a student, professional, or tech enthusiast, 
                embracing new knowledge and innovation keeps you ahead in an ever-evolving world. Stay curious, stay learning
              </p>
            </div>
      </motion.div>
    </div>
  );
};

export default MultiAnimation;
