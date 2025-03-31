"use client";
import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { Button } from "@/components/ui/button";
import emailjs from '@emailjs/browser';
import { useRouter } from "next/navigation"; 

const AnimationContact = () => {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.2 });
  const router = useRouter(); 

  const EmailSender = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    emailjs.sendForm('service_rao5toe', 'template_eltba09', e.target as HTMLFormElement, '5ISGpf489MjrKOJ6O')
      .then(() => {
        console.log("Email sent successfully!");
        router.push('/contactEmail'); 
      })
      .catch((error) => {
        console.error("Email sending failed:", error);
      });
  };

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 50 }}
      animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
    >
      <h1 className="font-bold text-lg">Have Questions?</h1>
      <p className="mt-4">Lorem ipsum dolor sit amet, consectetur adipiscing elit.</p>
      <form className="mt-5" onSubmit={EmailSender}>
        <input type="text" name="name" className="w-full border rounded-lg p-2" placeholder="Enter your name" required />
        <input type="email" name="email" className="w-full mt-3 border rounded-lg p-2" placeholder="Email Address" required />
        <input type="text" name="subject" className="w-full mt-3 border rounded-lg p-2" placeholder="Subject" required />
        <textarea name="textmsg" className="w-full mt-3 border rounded-lg p-2" rows={5} placeholder="Your Message" required></textarea>
        
        <Button type="submit" className="rounded-full bg-orange-500 hover:bg-teal-600 text-white mt-3">
          SEND MESSAGE
        </Button>
      </form>
    </motion.div>
  );
};

export default AnimationContact;
