"use client";

import { useState } from "react";
import Image from "next/image";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";

import testimonialsData from "@/lib/content/testimonials";
import Footer from "../footer/Footer";
import Community from "../community/Community";

const Testimonials = () => {
  const [showAll, setShowAll] = useState(false);

  const description =
    "Our students rave about the transformative impact of our courses on their careers. Learners consistently praise the high-quality instruction and the practical, real-world focus of the curriculum. Many highlight the flexibility of the online learning format, allowing them to study at their own pace while balancing other commitments.";

  const maxDisplayed = 6;

  return (
    <>
      <div className=" bg-gray-50">
      <div className="flex flex-col items-center p-4 justify-center container max-w-7xl mx-auto">
        <div className="flex flex-col gap-5 my-8">
          <h2 className="text-center text-4xl font-medium">What Our Students Say</h2>
          <p className=" text-muted-foreground p-4">
            {description.split("<br />").map((line, i) => (
              <span key={i}>
                {line}
                {i !== description.split("<br />").length - 1 && <br />}
              </span>
            ))}
          </p>
        </div>
      </div>

      <div className="relative container p-4 max-w-7xl mx-auto">
        <div
          className={cn(
            "flex justify-center items-center gap-5 flex-wrap",
            !showAll && testimonialsData.length > maxDisplayed && "max-h-[720px] overflow-hidden"
          )}
        >
          {testimonialsData
            .slice(0, showAll ? undefined : maxDisplayed)
            .map((testimonial, index) => (
              <Card key={index} className="w-80 h-auto p-5 relative bg-card m-auto hover:bg-green-300 bg-green-50 shadow-green-900/50 border-border">
                <div className="flex items-center">
                  <Image
                    src={testimonial.image}
                    alt={testimonial.name}
                    width={50}
                    height={50}
                    className="rounded-full"
                  />
                  <div className="flex flex-col pl-4">
                    <span className="font-semibold text-base">{testimonial.name}</span>
                    <span className="text-sm text-muted-foreground">{testimonial.username}</span>
                  </div>
                </div>
                <div className="mt-5 mb-5">
                  <p className="text-foreground font-medium ">{testimonial.text}</p>
                </div>
              </Card>
            ))}
        </div>

        {testimonialsData.length > maxDisplayed && !showAll && (
          <>
            {/* <div className="absolute bottom-0 left-0 w-full h-20 bg-gradient-to-t from-background to-transparent" /> */}
            <div className="flex justify-center pb-10 mt-5">
              <Button variant="default" onClick={() => setShowAll(true)} className="bg-orange-500 text-gray-900 hover:bg-teal-600 hover:text-gray-100">
                Load More
              </Button>
            </div>
          </>
        )}
      </div>
    </div>
      <Footer/>
    </>
  );
};

export default Testimonials;
