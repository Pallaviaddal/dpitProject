"use client";

import * as React from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip";
import { Instagram, Linkedin, Send, Twitter,PhoneCall, Youtube } from "lucide-react";
import Link from "next/link";
import Community from "../community/Community";

const Footer = () => {
  const [email, setEmail] = React.useState("");
  const [isValid, setIsValid] = React.useState(false);
  return (
    <>
    <Community/>
      <footer className="relative text-foreground transition-colors duration-300">
      <div className="container mx-auto px-4 py-12 md:px-6 lg:px-8">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-4">
          <div className="relative">
            <h2 className="mb-4 text-3xl font-bold tracking-tight">Stay Connected</h2>
            <p className="mb-6 text-muted-foreground">
              Join our newsletter for the latest updates and exclusive offers.
            </p>
            <form className="relative" onSubmit={(e) => {
                e.preventDefault();
                if (isValid) {
                  window.location.href = "https://www.linkedin.com/groups/14589161/";
                }
              }}>
              <Input
                type="email"
                placeholder="Enter your email"
                className="pr-12 backdrop-blur-sm"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  setIsValid(/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(e.target.value));
                }}
                required
              />
              <Button
                type="button"
                size="icon"
                className={`absolute right-1 top-1 h-8 w-8 rounded-full transition-transform hover:scale-105 ${
                  isValid ? "bg-gray-800 text-white" : "bg-gray-400 cursor-not-allowed"
                }`}
                disabled={!isValid}
                onClick={() => {
                  if (isValid) {
                    window.location.href = "https://www.linkedin.com/groups/14589161/";
                  }
                }}
              >
                <Send className="h-4 w-4 text-white" />
              </Button>
            </form>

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
                Phone: <a href="tel:+918309048425" className=" text-gray-900">+91 8309048425 </a>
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
          <p className="text-sm text-muted-foreground"> Incubated By DRECON</p>
        </div>
      </div>
    </footer>
    </>
  );
};

export default Footer;
