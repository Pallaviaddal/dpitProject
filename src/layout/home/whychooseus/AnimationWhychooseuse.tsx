"use client";
import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { Button } from "@/components/ui/button";

const AnimationWhychooseuse = () => {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.2 });

  return (
    <motion.div
    ref={ref}
      initial={{ opacity: 0, y: 50 }}
      animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
    
    >
      <div className="space-y-4 my-auto">
            <h2 className="text-lg font-medium text-muted-foreground">Features of Our Courses</h2>
            <h3 className="text-4xl font-bold tracking-tight">Why Choose Us?</h3>
            <p className="text-lg text-muted-foreground">
              At DataPulse Info Tech, we are committed to providing top-tier software education, 
              ensuring that every student gains the skills needed to excel in the tech industry. 
              Here’s why thousands of learners trust us:
            </p>
          </div>
    </motion.div>
  );
};

export default AnimationWhychooseuse;
