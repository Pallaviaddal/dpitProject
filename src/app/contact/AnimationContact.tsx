"use client";
import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { Button } from "@/components/ui/button";

const AnimationContact = () => {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.2 });

  return (
    <motion.div
    ref={ref}
      initial={{ opacity: 0, y: 50 }}
      animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
    
    >
      <h1 className="font-bold text-lg">Have Questions?</h1>
        <p className="mt-4">Lorem ipsum dolor sit amet, consectetur adipiscing elit.</p>
        <div className="mt-5">
            <input type="text" className="w-full border rounded-lg p-2" placeholder="Enter your name" />
            <input type="text" className="w-full mt-3 border rounded-lg p-2" placeholder="Email Address" />
            <input type="text" className="w-full mt-3 border rounded-lg p-2" placeholder="Subject" />
            <textarea className="w-full mt-3 border rounded-lg p-2" rows={5} placeholder="Your Message"></textarea>
            <Button className="rounded-full bg-orange-500 hover:bg-teal-600 text-white mt-3">
            SEND MESSAGE
            </Button>
        </div>
    </motion.div>
  );
};

export default AnimationContact;
