import Hero from "@/layout/home/hero/Hero";
import "./Style.css";
import { Button } from "@/components/ui/button";
import { MapPin,Mail,Phone,PhoneCall,Twitter, Instagram, Linkedin,Youtube } from 'lucide-react';
import Footer from "@/layout/home/footer/Footer";
import Link from "next/link";
export default function Contact() {
  return (
    <div className='bodyContainer'>
      <Hero />
      <div className="relative bg-teal-600 bg-opacity-80">
        <div className="relative max-w-7xl mx-auto px-6 pt-32 pb-32">
          <h1 className="text-6xl font-bold text-white mb-6 max-w-2xl">
            Get in Touch
          </h1>
          <p className=" text-white/90 mb-12 max-w-2xl">
            Unlock your potential with our comprehensive online courses. Learn from industry experts and advance your career with practical skills that matter.
          </p>
        </div>
        <div className="absolute bottom-0 left-0 right-0 ">
          <svg className="fill-gray-50" viewBox="0 -2 1435 120" xmlns="http://www.w3.org/2000/svg">
            <path d="M0 120L48 105C96 90 192 60 288 47.5C384 35 480 40 576 55C672 70 768 95 864 100C960 105 1056 90 1152 75C1248 60 1344 45 1392 37.5L1440 30V120H1392C1344 120 1248 120 1152 120C1056 120 960 120 864 120C768 120 672 120 576 120C480 120 384 120 288 120C192 120 96 120 48 120H0Z"/>
          </svg>
        </div>
      </div>
      <div className="relative bg-white">
        <div className="grid md:grid-cols-12 gap-6">
          <div className="md:col-span-6 p-10">
            <p className="text-3xl font-bold">Contact Us</p>
            <p className="pt-4">Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ut elit tellus,
                luctus nec ullamcorper mattis, pulvinar dapibus leo</p>
            <div className="pt-5 flex flex-row">
              <MapPin className="w-[70px] h-7 pe-3"/>
              <p>Beside Kamala Hospital, Opposite Pragathi Degree College, Near Pista House, Above Sri Academy, 
                Gaddiannaram X Roads, Dilsukhnagar, Hyderabad, Telangana, India - 500060</p>
            </div>
            <div className="flex mt-2 flex-row">
              <Mail className="pe-2 me-2"/>
              <p>info@datapulseinfotech.com</p>
            </div>
            <div className="flex mt-2 flex-row">
              <Phone className="pe-2 me-2"/>
              <p>+91 8309048425</p>
            </div>
            <div className="flex mt-3 flex-row grid md:grid-cols-12 gap-4">
              <div className="md:col-span-3">
                <p className="mt-2 font-bold">Keep in Touch</p>
              </div>
              <div className="md:col-span-9 flex flex-row">
                <Link href="https://chat.whatsapp.com/HQy3xVIeHnf4VXyJMXbzhy" className="rounded-full me-6 p-3 border border-input bg-background hover:bg-accent hover:text-accent-foreground">
                  <PhoneCall className="h-4 w-4" />
                </Link>
                <Link href="https://m.youtube.com/channel/UCxYAfQ3kuwPpjurHSIpAb1Q" className="rounded-full me-6 p-3 border border-input bg-background hover:bg-accent hover:text-accent-foreground">
                  <Youtube className="h-4 w-4" />
                </Link>
                <Link href="https://www.linkedin.com/groups/14589161/" className="rounded-full me-6 p-3 border border-input bg-background hover:bg-accent hover:text-accent-foreground">
                  <Linkedin className="h-4 w-4" />
                </Link>
                <Link href="https://www.instagram.com/datapulse52/profilecard/?igsh=MWlxem1vZzFlaDg2YQ==" className="rounded-full me-6 p-3 border border-input bg-background hover:bg-accent hover:text-accent-foreground">
                  <Instagram className="h-4 w-4" />
                </Link>
                <Link href="https://x.com/datapulse2050" className="rounded-full me-6 p-3 border border-input bg-background hover:bg-accent hover:text-accent-foreground">
                  <Twitter className="h-4 w-4" />
                </Link>
              </div>
            </div>
            <div className="mt-5">
             <iframe src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3807.93531386352!2d78.51849287547296!3d17.366845383516864!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bcb98f685555555%3A0xeb8881c9de2c0cd8!2sData%20Pulse%20Infotech!5e0!3m2!1sen!2sin!4v1740485773051!5m2!1sen!2sin" className="w-full h-64" allowFullScreen loading="lazy" referrerPolicy="no-referrer-when-downgrade"></iframe>
            </div>
          </div>
          <div className="md:col-span-6 ms-10 me-10 flex flex-col justify-center p-10 rounded-lg border bg-card drop-shadow-[0_35px_35px_rgba(0,0,0,0.25)] text-card-foreground shadow-lg m-auto">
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
          </div>
        </div>
        <Footer />
      </div>
    </div>
  );
}