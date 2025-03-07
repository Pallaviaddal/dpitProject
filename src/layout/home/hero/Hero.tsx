'use client';
import { useState } from "react";
import { Bot } from 'lucide-react';
import Link from "next/link";

import { Menu, X } from 'lucide-react';

const Hero = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const navItems = [
    { name: 'Home', href: '/' },
    { name: 'Courses', href: '/courses' },
    { name: 'About Us', href: '/about' },
    { name: 'Instructors', href: '/instructors' },
    { name: 'Contact', href: '/contact' },
    // { name: 'ChatBot', href: '/chatbot' },
  ];
  return (
    <>
      <div className="bg-teal-600  bg-opacity-80 ">
        <nav className="flex items-center justify-between w-full z-80 transition-all duration-300 py-4 container max-w-7xl mx-auto sm">
          <div>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <Link href={"/"}><img width={"200"} src="https://res.cloudinary.com/diht3xqze/image/upload/v1740121472/logo-Photoroom_odsita.png" alt="Data pulse info tech logo" /></Link>
          </div>
          <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8">
            <div className="flex justify-between h-16">
              {/* Desktop Navigation */}
              <div className="hidden lg:flex gap-2 ps-20 items-center space-x-8">
                {navItems.map((item) => (
                  <Link
                    key={item.name}
                    href={item.href}
                    className="text-gray-700  hover:text-primary transition-colors duration-200 font-medium"
                  >
                    {item.name}
                  </Link>
                ))}
                <Link
                  href="/chatbot"
                  className="text-gray-700 flex hover:text-primary transition-colors duration-200 font-medium"
                >
                  <Bot className="me-1"/> ChatBot
                </Link>
                <Link
                  href="/get-started"
                  className=" bg-orange-500 hover:bg-teal-600 px-6 py-2 rounded-full  transition-colors duration-200"
                >
                  START LEARNING
                </Link>
              </div>

              {/* Mobile menu button */}
              <div className="lg:hidden flex justify-betweem items-center">
                <button
                  onClick={() => setIsMenuOpen(!isMenuOpen)}
                  className="inline-flex items-center flex justify-end p-2 rounded-md text-gray-700 hover:text-gray-900 hover:bg-gray-150 outline-none focus:outline-none focus:ring-2 focus:ring-inset focus:ring-primary"
                >
                  <span className="sr-only ">Open main menu</span>
                  {isMenuOpen ? (
                    <X className="block h-6 w-6" />
                  ) : (
                    <Menu className="block h-6 w-6" />
                  )}
                </button>
              </div>
            </div>
          </div>

          {/* Mobile menu */}
          {isMenuOpen && (
            <div className="lg:hidden">
              <div className="px-2 pt-2 pb-3 space-y-2 md:px-3">
                {navItems.map((item) => (
                  <Link
                    key={item.name}
                    href={item.href}
                    className="block px-3 py-2 rounded-md text-base font-medium text-gray-700 hover:text-gray-900 hover:bg-gray-50"
                    onClick={() => setIsMenuOpen(false)}
                  >
                    {item.name}
                  </Link>
                ))}
                <Link
                  href="/chatbot"
                  className="block px-3 py-2 pb-3 flex rounded-md text-base font-medium text-gray-700 hover:text-gray-900 hover:bg-gray-50"
                  onClick={() => setIsMenuOpen(false)}
                >
                  <Bot className="me-2"/> ChatBot
                </Link>
                <Link
                  href="/get-started"
                  className="block px-3 py-3 rounded-md text-base font-medium bg-primary text-primary-foreground hover:bg-primary/90"
                  onClick={() => setIsMenuOpen(false)}
                >
                  START LEARNING
                </Link>
              </div>
            </div>
          )}
        </nav>
      </div>

    </>
  );
};

export default Hero;
