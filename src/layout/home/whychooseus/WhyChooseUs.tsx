import { Crown, Clock, Award,Globe , type LucideIcon } from "lucide-react";
import AnimationWhychooseuse from "./AnimationWhychooseuse";

interface Feature {
  icon: LucideIcon;
  title: string;
  description: string;
}

const features: Feature[] = [
  {
    icon: Crown,
    title: "Best Industry Leaders",
    description:
      "Learn from top industry experts with years of real-world experience. Our instructors bring cutting-edge knowledge and hands-on insights to every lesson, ensuring you receive the highest quality education.",
  },
  {
    icon: Clock,
    title: "Learn Online at Your Own Pace",
    description:
      "We offer both online and offline learning options, giving you the flexibility to study anytime, anywhere. Our 24/7 accessible course materials allow you to learn at a pace that suits your schedule.",
  },
  {
    icon: Award,
    title: "Hands-On Learning with Real Projects",
    description:
      "Gain practical experience by working on real-world projects. Our project-based learning approach ensures that you can apply your skills confidently in a professional setting.",
  },
  {
    icon: Globe ,
    title: "Community & Networking Opportunities",
    description:
      "Join a thriving community of tech enthusiasts, mentors, and industry leaders. Collaborate, share ideas, and grow your professional network through our exclusive events and workshops.",
  },
 
];

export default function WhyChooseUs() {
  return (
    <section className="py-16 px-4 md:px-6  bg-gray-50 lg:px-8 relative">
      <div className="absolute inset-0 p-4 "></div>
      <div className="max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-12 items-start">
          {/* Left Column - Headers */}
            <div className="my-auto"><AnimationWhychooseuse/></div>

          {/* Right Column - Features */}
          <div className="">
            {features.map((feature, index) => (
              <div key={index}>
                <div className="flex gap-4 px-6 py-3">
                  <div className="rounded-full bg-teal-600  p-2 h-fit">
                    <feature.icon className="h-6 w-6 text-white" />
                  </div>
                  <div className="space-y-2">
                    <h4 className="text-xl font-semibold">{feature.title}</h4>
                    <p className="text-muted-foreground text-justify">{feature.description}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
