import { Crown, Clock, Award, type LucideIcon } from "lucide-react";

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
      "Learn from top industry experts who bring real-world experience and cutting-edge knowledge to every lesson, ensuring you receive the highest quality education.",
  },
  {
    icon: Clock,
    title: "Learn Online at Your Own Pace",
    description:
      "Flexible learning designed around your schedule. Access course materials 24/7 and progress through lessons at a pace that works best for you.",
  },
  {
    icon: Award,
    title: "Professional Certification",
    description:
      "Earn industry-recognized certificates upon completion. Our certifications are valued by employers and demonstrate your expertise in the field.",
  },
];

export default function WhyChooseUs() {
  return (
    <section className="py-16 px-4 md:px-6 bg-white lg:px-8 relative">
      <div className="absolute inset-0 p-4 bg-[linear-gradient(to_right,#8988882c_1px,transparent_1px),linear-gradient(to_bottom,#8988882c_1px,transparent_1px)] bg-[size:25px_40px] [mask-image:radial-gradient(ellipse_80%_100%_at_50%_0%,#000_70%,transparent_110%)]"></div>
      <div className="max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-12 items-start">
          {/* Left Column - Headers */}
          <div className="space-y-4">
            <h2 className="text-lg font-medium text-muted-foreground">Features of Our Courses</h2>
            <h3 className="text-4xl font-bold tracking-tight">Why Choose Us?</h3>
            <p className="text-lg text-muted-foreground">
              Discover why thousands of students trust our platform for their educational journey.
              We combine expertise, flexibility, and quality to deliver an unmatched learning
              experience.
            </p>
          </div>

          {/* Right Column - Features */}
          <div className="space-y-6">
            {features.map((feature, index) => (
              <div key={index}>
                <div className="flex gap-4 p-6">
                  <div className="rounded-full bg-[#FF8A3D] p-3 h-fit">
                    <feature.icon className="h-6 w-6 text-white" />
                  </div>
                  <div className="space-y-2">
                    <h4 className="text-xl font-semibold">{feature.title}</h4>
                    <p className="text-muted-foreground">{feature.description}</p>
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
