import Hero from "@/layout/home/hero/Hero";
import Instructor from "./Insturctor";
import "./Style.css";
import Footer from "@/layout/home/footer/Footer";
import FloatingChatBot from "@/layout/home/hero/FloatingChatBot";


const instructors = [
    {   id: 1,
        image: "/assets/sliders/rajashekar.png",
        name: "Rajashekar",
        role: "Founder & C.E.O at DataPulse InfoTech",
        description: "Data Engineer | Pyspark | SQL | Databricks | Aws | Certified Databricks data engineer | Apache spark developer| Power BI | Data Analyst"
    },
    {   id: 6,
        image: "/assets/sliders/sherif.jpg",
        name: "Sherif",
        role: "Back-End Developer at DataPulse InfoTech",
        description: "Python | React js | Python Frame Work"
    },
    {   id: 2,
        name: "Manideep",
        role: "Founder & C.T.O at Happening Hub",
        image: "/assets/sliders/Image from iOS.jpg",
        description: `React Developer with 5+ years of experience building accessible web applications using the MERN stack 
        (MongoDB, Express, React, Node.js) and TypeScript.Proficient in HTML, CSS, JavaScript, Node.js frameworks (Express), 
        MongoDB integration, and Agile methodologies`
    },
    {    id: 3,
        name: "Srishma Reddy",
        role: "Founder & C.E.O at Dwarah",
        image: "/assets/sliders/image.png",
        description: `Interior Designer with 4+ years of experience in practical design execution and advanced proficiency in AutoCAD, SketchUp, Lumion, Photoshop, V-Ray, and 3ds Max. Passionate about creating functional, aesthetic 
        spaces and dedicated to mentoring aspiring designers in mastering essential industry tools.`
    },
    {    id: 4,
        name: "Sai Dinesh",
        role: "M.S Robotics at UMD",
        image: "/assets/sliders/Image from iOS.jpg",
        description: `Former R&D Design Engineer at Medha Servo Drives | Expert in EV Motor Design, Battery Thermal Management Systems (BTMS), and Structural Integration | Experienced in converting diesel trucks to 
        electric, optimizing thermal performance, and enhancing EV reliability. Passionate about Robotics and EV innovation.`
    },
    {    id: 5,
        name: "Harish M",
        role: "Azure Data Engineer at TCS",
        image: "/assets/sliders/Image from iOS.jpg",
        description: `Experienced Data Engineer with 3+ years of professional experience designing scalable data pipelines and orchestrating ETL workflows 
        using Apache Airflow. Skilled in automating data ingestion, optimizing Airflow DAGs, and ensuring data reliability and quality.`
    },
]

export default function Instructors() {
    return (
      <div className='bodyContainer'>
        <Hero />
        <div className="relative bg-teal-600 bg-opacity-80">
          <div className="relative container max-w-7xl mx-auto px-6 pt-32 pb-32">
            <h1 className="text-5xl font-bold text-white mb-6 max-w-2xl">
            Mentors
            </h1>
            <p className=" text-white/90 mb-12 text-lg max-w-2xl">
                At Pulse Infotech Edutech, our mentors are more than just teachers—they are industry experts, mentors, 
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
            <h1 className="text-2xl font-bold">Our Mentors</h1>
            </div>
            <div className=" py-10  col-span-8 md:ps-10 md:pe-10 lg:p-3">
              <p>At Data Pulse Infotech, our mentors don’t just 
                impart knowledge—they ignite curiosity, inspire innovation, and empower learners to take control of their future.</p>
            </div>
          </div>
        </div>
        <div className="bg-white">
          <div className="bg-white p-4">
            <div className="grid md:grid-cols-12 pb-10 mx-auto my-auto  gap-10  container max-w-7xl mx-auto">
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