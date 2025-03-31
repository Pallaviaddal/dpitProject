"use client";
import { SetStateAction, useState } from "react";
import * as React from "react";

import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip";
import { Instagram, Linkedin, Send, Twitter,PhoneCall, Youtube } from "lucide-react";
import Link from "next/link";
import Community from "../community/Community";
import emailjs from '@emailjs/browser'

import { Button, Input } from "@headlessui/react";

const Footer = () => {
  const [email, setEmail] = useState("");
    const [message, setMessage] = useState("");
    const [showPopup, setShowPopup] = useState(false);

    const validateEmail = (email: string) => {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/; // Basic email validation
        return emailRegex.test(email);
    }
    
    const [loading,setLoding] = useState(false)
    const headleSubmit = () => {
        if (loading === false){
            alert('Form Submited Successfully🎉')
            setLoding(true)
        }
    }
    const sendEmail = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault()
        emailjs.sendForm('service_rao5toe', 'template_hlvyn1f', e.currentTarget, '5ISGpf489MjrKOJ6O');
    }

    const handleEmailChange = (e: { target: { value: SetStateAction<string>; }; }) => {
        setEmail(e.target.value);
        setMessage(""); // Clear previous messages
    };
    const handleCloseChat = () => {
      setShowPopup(false);
    };

    const handleSubscribe = (e: { preventDefault: () => void; }) => {
        e.preventDefault();
        if (!email.trim()) {
            setMessage("⚠️ Please enter a valid email.");
            setShowPopup(false);
        } else if (!validateEmail(email)) {
            setMessage("⚠️ Email must contain '@', '.', and a valid domain (e.g., .com, .org).");
            setShowPopup(false);
        } else {
            setMessage(""); // Clear error message
            setShowPopup(true); // Show the popup
        }
      };

  return (
    <>
    <Community/>
      <footer className="relative text-foreground transition-colors bg-white duration-300">
      <div className="container mx-auto px-4 py-12 md:px-6 lg:px-8">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-4">
          <div className="relative">
            <h2 className="mb-4 text-3xl font-bold tracking-tight">Stay Connected</h2>
            <p className="mb-6 text-muted-foreground">
              Join our newsletter for the latest updates and exclusive offers.
            </p>
            <form className="w-full relative flex flex-col items-center">
                <Input
                    type="email"
                    placeholder="Enter your email"
                    className="p-2 w-full mt-2 px-4 rounded-md border border-gray-300 focus:outline-none focus:ring-2 focus:ring-primary"
                    value={email}
                    onChange={handleEmailChange}
                    required
                />
                {message && (
                    <p className={`text-sm mt-1 ${message.includes("⚠️") ? "text-red-500" : "text-green-500"}`}>
                        {message}
                    </p>
                )}
                <Button
                    type="submit"
                    className={`absolute right-1 top-1 h-8 w-8 rounded-full transition-transform hover:scale-105
                    ${!email.trim() ? "bg-gray-400 mt-2 me-2 cursor-not-allowed": "bg-gray-800 mt-2 me-2 text-white"}`}
                    onClick={handleSubscribe}
                    disabled={!email.trim()}
                >
                    <Send className="h-4 w-4 m-2 text-gray-100" />
                </Button>
            </form>
            {showPopup && (
                 <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center">
                 <div className="bg-white p-6 rounded-lg shadow-lg w-96">
                    <div className="flex justify-between">
                      <p className="text-gray-600">Please complete your details below:</p>
                      <button onClick={handleCloseChat} className="text-gray-500 text-xl hover:text-black">
                        ✖
                      </button>
                    </div>
                     <form className="flex flex-col mt-4" onSubmit={sendEmail}>
                         <label className="text-md font-bold">Name:</label>
                         <input type="text" name='name' placeholder="Enter your name" className="p-2 border rounded-md" required />
 
                         <label className="text-md mt-2 font-bold">Phone:</label>
                         <input type="tel" name='phone' placeholder="Enter your phone" className="p-2 mb-2 border rounded-md" required pattern="[0-9]{10}" />
                         
                         <label htmlFor="email" className="text-md mt-2 font-bold">email:</label>
                         <input type="email" id="email" name='email' value={email} placeholder="Enter your email" className="p-2 mb-2 border rounded-md" disabled  />
 
                         <label className="text-md mt-2 font-bold">Education Status:</label>
                         <input type="text" name='estatus' placeholder="Enter your education status" className="p-2 border rounded-md" required />
 
                         <label className="text-md mt-2 font-bold">Select Course:</label>
                         <select name='courses' className="p-2 border rounded-md mt-2" required>
                             <option value="Python">Python</option>
                             <option value="Web Development">Web Development</option>
                             <option value="Digital Marketing">Digital Marketing</option>
                             <option value="Data Engineering">Data Engineering</option>
                         </select>
 
                         <div className="">
                          <button type="submit" onClick={headleSubmit} className="bg-orange-500 text-white p-2 rounded-md mt-4 hover:bg-teal-600">
                              Submit
                          </button>
                          
                         </div>
                     </form>
                 </div>
             </div>
            )}
            <div className="absolute -right-4 top-0 h-24 w-24 rounded-full bg-primary/10 blur-2xl" />
          </div>
          <div>
            <h3 className="mb-4 text-lg font-semibold">Quick Links</h3>
            <nav className="space-y-2 text-sm">
              <Link href="/" className="block transition-colors text-gray-800 hover:underline hover:underline-offset-4 hover:text-blue-800">
                Home
              </Link>
              <Link href="/about" className="block transition-colors text-gray-800 hover:underline hover:underline-offset-4 hover:text-blue-800">
                About Us
              </Link>
              <Link href="/courses" className="block transition-colors text-gray-800 hover:underline hover:underline-offset-4 hover:text-blue-800">
                Courses
              </Link>
              <Link href="/contact" className="block transition-colors text-gray-800 hover:underline hover:underline-offset-4 hover:text-blue-800">
                Contact
              </Link>
            </nav>
          </div>
          <div>
            <h3 className="mb-4 text-lg font-semibold">Contact Us</h3>
            <address className=" text-sm not-italic">
              <p>
                Address: Beside Kamala Hospital, Opposite Pragathi Degree College, Near Pista House,
                Above Sri Academy, Gaddiannaram X Roads, Dilsukhnagar, Hyderabad, Telangana, India –
                500060
              </p>
              <p>
                Phone: <a href="tel:+918688503209" className=" text-gray-900">+91 8688503209 </a>
              </p>
              <p>

                Email: <a href="mailto:info@datapulseinfotech.com" className=" text-gray-900"
                >info@datapulseinfotech.com</a>
              </p>
            </address>
          </div>
          <div className="relative">
            <h3 className="mb-4 text-lg font-semibold">Follow Us</h3>
            <div className="mb-6 flex space-x-4">
              <TooltipProvider>
                <Tooltip>
                  <TooltipTrigger asChild>
                    <Link href="https://x.com/datapulse2050"  className="rounded-full p-2 border border-input bg-background text-gray-900 hover:bg-accent hover:text-accent-foreground">
                      <Twitter className="h-4 w-4" />
                      <span className="sr-only">Twitter</span>
                    </Link>
                  </TooltipTrigger>
                  <TooltipContent>
                    <p>Follow us on Twitter</p>
                  </TooltipContent>
                </Tooltip>
              </TooltipProvider>
              <TooltipProvider>
                <Tooltip>
                  <TooltipTrigger asChild>
                    <Link href="https://www.instagram.com/datapulse52/profilecard/?igsh=MWlxem1vZzFlaDg2YQ==" className="rounded-full p-2 border border-input bg-background text-gray-900 hover:bg-accent hover:text-accent-foreground">
                      <Instagram className="h-4 w-4" />
                      <span className="sr-only">Instagram</span>
                    </Link>
                  </TooltipTrigger>
                  <TooltipContent>
                    <p>Follow us on Instagram</p>
                  </TooltipContent>
                </Tooltip>
              </TooltipProvider>
              <TooltipProvider>
                <Tooltip>
                  <TooltipTrigger asChild>
                    <Link href="https://www.linkedin.com/groups/14589161/" className="rounded-full p-2 border border-input bg-background text-gray-900 hover:bg-accent hover:text-accent-foreground">
                      <Linkedin className="h-4 w-4" />
                      <span className="sr-only">LinkedIn</span>
                    </Link>
                  </TooltipTrigger>
                  <TooltipContent>
                    <p>Connect with us on LinkedIn</p>
                  </TooltipContent>
                </Tooltip>
              </TooltipProvider>
              <TooltipProvider>
                <Tooltip>
                  <TooltipTrigger asChild>
                    <Link href="https://chat.whatsapp.com/HQy3xVIeHnf4VXyJMXbzhy" className="rounded-full p-2 border border-input bg-background text-gray-900 hover:bg-accent hover:text-accent-foreground">
                      <PhoneCall className="h-4 w-4" />
                      <span className="sr-only">LinkedIn</span>
                    </Link>
                  </TooltipTrigger>
                  <TooltipContent>
                    <p>Connect with us on LinkedIn</p>
                  </TooltipContent>
                </Tooltip>
              </TooltipProvider>
              <TooltipProvider>
                <Tooltip>
                  <TooltipTrigger asChild>
                    <Link href="https://m.youtube.com/channel/UCxYAfQ3kuwPpjurHSIpAb1Q" className="rounded-full p-2 border border-input bg-background text-gray-900 hover:bg-accent hover:text-accent-foreground">
                      <Youtube className="h-4 w-4" />
                      <span className="sr-only">LinkedIn</span>
                    </Link>
                  </TooltipTrigger>
                  <TooltipContent>
                    <p>Connect with us on LinkedIn</p>
                  </TooltipContent>
                </Tooltip>
              </TooltipProvider>
            </div>
          </div>
        </div>
        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t pt-8 text-center md:flex-row">
          <p className="text-sm text-muted-foreground">
            Copyright ©2025 Datapulseinfotech. All rights reserved.
          </p>
          <p className="text-sm text-muted-foreground"> Incubated By <Link href='https://drecon.io' className="text-blue-800 hover:underline hover:underline-offset-4">DRECON</Link></p>
        </div>
      </div>
    </footer>
    </>
  );
};

export default Footer;
