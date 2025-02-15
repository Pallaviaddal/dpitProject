import React from "react";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import HeroSlider from "./HeroSlider";

const Hero = () => {
  return (
    <div>
      <div className="px-10 flex items-center justify-between border-b bg-white">
        <div>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img width={"200"} src="/assets/logo.jpeg" alt="Data pulse info tech logo" />
        </div>
        <div>
          <nav>
            <ul className="flex gap-10 text-sm font-medium">
              <li>
                <Link href="">Home</Link>
              </li>
              <li>
                <Link href="">About Us</Link>
              </li>
              <li>
                <Link href="">Our Courses</Link>
              </li>
              <li>
                <Link href="">Enquiry</Link>
              </li>
              <li>
                <Link href="">Contact Us</Link>
              </li>
            </ul>
          </nav>
        </div>
        <div>
          <Button>Login / Signup</Button>
        </div>
      </div>
      <HeroSlider />
    </div>
  );
};

export default Hero;
