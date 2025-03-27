import Hero from "@/layout/home/hero/Hero";
import Instructor from "./Insturctor";
import "./Style.css";
import Footer from "@/layout/home/footer/Footer";
import FloatingChatBot from "@/layout/home/hero/FloatingChatBot";


const instructors = [
    {   id: 1,
        name: "Manideep",
        role: "Marketing Instructor",
        image: "https://websitedemos.net/online-courses-02/wp-content/uploads/sites/542/2021/03/instructor-02-free-img.jpg",
        description: "Experienced marketing instructor with a passion for teaching."
    },
    {    id: 2,
        name: "Rajashekar",
        role: "Marketing Instructor",
        image: "https://websitedemos.net/online-courses-02/wp-content/uploads/sites/542/2020/02/instructor-04-free-img.jpg",
        description: "Expert in digital marketing and social media strategies."
    },
    {    id: 3,
        name: "Rajashekar",
        role: "Marketing Instructor",
        image: "https://websitedemos.net/online-courses-02/wp-content/uploads/sites/542/2020/02/instructor-03-free-img.jpg",
        description: "Specializes in content marketing and brand management."
    },
]

export default function Instructors() {
    return (
      <div className='bodyContainer'>
        <Hero />
        <div className="relative bg-teal-600 bg-opacity-80">
          <div className="relative max-w-7xl mx-auto px-6 pt-32 pb-32">
            <h1 className="text-5xl font-bold text-white mb-6 max-w-2xl">
            Instructors
            </h1>
            <p className=" text-white/90 mb-12 text-lg max-w-2xl">
                At Pulse Infotech Edutech, our instructors are more than just teachers—they are industry experts, mentors, 
                and innovators dedicated to shaping the future of learning. With extensive experience in cutting-edge technologies, 
                real-world problem-solving, and industry best practices, they bring practical knowledge and hands-on expertise to every lesson.
            </p>
          </div>
          <div className="absolute bottom-0 left-0 right-0 ">
            <svg className="fill-white" viewBox="0 -2 1439 120" xmlns="http://www.w3.org/2000/svg">
              <path d="M0 120L48 105C96 90 192 60 288 47.5C384 35 480 40 576 55C672 70 768 95 864 100C960 105 1056 90 1152 75C1248 60 1344 45 1392 37.5L1440 30V120H1392C1344 120 1248 120 1152 120C1056 120 960 120 864 120C768 120 672 120 576 120C480 120 384 120 288 120C192 120 96 120 48 120H0Z"/>
            </svg>
          </div>
        </div>
        <div className="bg-white p-4">
          <div className="relative grid lg:grid-cols-12   container max-w-7xl mx-auto">
            <div className="col-span-5 flex flex-col p-4 justify-center">
            <p className=" text-md font-bold">Teacher With Vision</p>
            <h1 className="text-2xl font-bold">Our Instructors</h1>
            </div>
            <div className=" py-10  col-span-8 md:ps-10 md:pe-10 lg:p-3">
              <p>At Data Pulse Infotech, our instructors don’t just 
                impart knowledge—they ignite curiosity, inspire innovation, and empower learners to take control of their future.</p>
            </div>
          </div>
        </div>
        <div className="bg-white">
          <div className="bg-white p-4">
            <div className="grid md:grid-cols-12 pb-10  gap-20  container max-w-7xl mx-auto">
              {instructors.map((instructor) => (
                  <Instructor key={instructor.id} details={instructor}/>
              ))}
            </div>
          </div>
        <Footer/>
        <FloatingChatBot/>
        </div>
      </div>
    );
  }