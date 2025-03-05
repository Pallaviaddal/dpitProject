"use client";

import * as React from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip";
import { Facebook, Instagram, Linkedin, Send, Twitter,PhoneCall, Youtube } from "lucide-react";
import Link from "next/link";

const Footer = () => {
  return (
    <footer className="relative border-t bg-background text-foreground transition-colors duration-300 mt-20 container max-w-7xl mx-auto">
      <div className="container mx-auto px-4 py-12 md:px-6 lg:px-8">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-4">
          <div className="relative">
            <h2 className="mb-4 text-3xl font-bold tracking-tight">Stay Connected</h2>
            <p className="mb-6 text-muted-foreground">
              Join our newsletter for the latest updates and exclusive offers.
            </p>
            <form className="relative">
              <Input
                type="email"
                placeholder="Enter your email"
                className="pr-12 backdrop-blur-sm"
              />
              <Button
                type="submit"
                size="icon"
                className="absolute right-1 top-1 h-8 w-8 rounded-full bg-primary text-primary-foreground transition-transform hover:scale-105"
              >
                <Send className="h-4 w-4" />
                <span className="sr-only">Subscribe</span>
              </Button>
            </form>
            <div className="absolute -right-4 top-0 h-24 w-24 rounded-full bg-primary/10 blur-2xl" />
          </div>
          <div>
            <h3 className="mb-4 text-lg font-semibold">Quick Links</h3>
            <nav className="space-y-2 text-sm">
              <Link href="/" className="block transition-colors hover:text-primary">
                Home
              </Link>
              <Link href="/about" className="block transition-colors hover:text-primary">
                About Us
              </Link>
              <Link href="/courses" className="block transition-colors hover:text-primary">
                Courses
              </Link>
              <Link href="/contact" className="block transition-colors hover:text-primary">
                Contact
              </Link>
            </nav>
          </div>
          <div>
            <h3 className="mb-4 text-lg font-semibold">Contact Us</h3>
            <address className="space-y-2 text-sm not-italic">
              <p>
                Address: Beside Kamala Hospital, Opposite Pragathi Degree College, Near Pista House,
                Above Sri Academy, Gaddiannaram X Roads, Dilsukhnagar, Hyderabad, Telangana, India –
                500060
              </p>
              <p>
                Phone: <a href="tel:+918309048425">+91 8309048425 </a>
              </p>
              <p>
                Email: <a href="mailto:info@datapulseinfotech.com">info@datapulseinfotech.com</a>
              </p>
            </address>
          </div>
          <div className="relative">
            <h3 className="mb-4 text-lg font-semibold">Follow Us</h3>
            <div className="mb-6 flex space-x-4">
              <TooltipProvider>
                <Tooltip>
                  <TooltipTrigger asChild>
                    <Link href="https://x.com/datapulse2050"  className="rounded-full p-3 border border-input bg-background hover:bg-accent hover:text-accent-foreground">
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
                    <Link href="https://www.instagram.com/datapulse52/profilecard/?igsh=MWlxem1vZzFlaDg2YQ==" className="rounded-full p-3 border border-input bg-background hover:bg-accent hover:text-accent-foreground">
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
                    <Link href="https://www.linkedin.com/groups/14589161/" className="rounded-full p-3 border border-input bg-background hover:bg-accent hover:text-accent-foreground">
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
                    <Link href="https://chat.whatsapp.com/HQy3xVIeHnf4VXyJMXbzhy" className="rounded-full p-3 border border-input bg-background hover:bg-accent hover:text-accent-foreground">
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
                    <Link href="https://m.youtube.com/channel/UCxYAfQ3kuwPpjurHSIpAb1Q" className="rounded-full p-3 border border-input bg-background hover:bg-accent hover:text-accent-foreground">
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
          <p className="text-sm text-muted-foreground">Powered by Online Courses</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
