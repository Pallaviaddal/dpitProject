import { notFound } from "next/navigation";
import { JSX } from "react";
import CourseDropdown from "./dropdown";
const courseData: Record<string, { title: string; description: string; image: string; headLine?: string; keyPointsHeading?: string; keyPoints?: string | JSX.Element; courseDescription?: string; mainContant?: string }> = {

  react: {
        image: "/assets/sliders/reactjsCourses.jpg",
        headLine:'React Essentials',
        title: "Course Description",
        description: `React.js is a JavaScript library for building 
                        interactive user interfaces, primarily for single-page applications. 
                        Developed by Facebook, it uses a component-based architecture, enabling reusable UI elements. 
                        React employs a virtual DOM for efficient rendering, updating only necessary parts of the UI. 
                        It follows a declarative programming approach, making code more predictable and easier to debug. 
                        React also supports hooks for managing state and side effects without class components. 
                        With tools like JSX, React Router, and state management libraries (Redux, Context API), it simplifies frontend development.
                        Its ecosystem includes Next.js for server-side rendering and React Native for mobile apps.`,
        keyPointsHeading:'Key Concepts Covered Include:',
        keyPoints: <span>
                <li className="py-2">React Components</li>
                <li className="py-2">React Hooks</li>
                <li className="py-2">React Context</li>
                <li className="py-2">React Router</li>
                <li className="py-2">React Testing</li>
        </span>,
        courseDescription: `A React.js course covers fundamentals like components, 
                        props, state, and lifecycle methods. It includes hooks, context API, 
                        routing, and API integration. Advanced topics may include Redux, performance optimization, 
                        and Next.js. Hands-on projects help learners build real-world applications efficiently.`,
        mainContant:'Course Content',
        
  },
  javascript: {
      image: "/assets/sliders/javascriptcourses.png",
      headLine:'Full Stack JavaScript Essentials',
        title: "Course Description",
        description:`JavaScript is a versatile, high-level programming language primarily used for web development. 
                    It enables dynamic, interactive content in browsers, working alongside HTML and CSS. As a lightweight, 
                    interpreted language, JavaScript supports event-driven, functional, and object-oriented programming paradigms. 
                    It powers front-end frameworks like React, Angular, and Vue.js, while Node.js extends its capabilities to server-side development. 
                    JavaScript uses asynchronous programming with promises, async/await, and event loops for efficient execution. 
                    It interacts with the DOM for real-time updates and supports APIs for external data handling. 
                    Its vast ecosystem, including libraries and frameworks, makes it essential for modern web and full-stack development.`,
        keyPointsHeading:'Key Concepts Covered Include:',
        keyPoints: <span>
                <li className="py-2">Asynchronous JavaScript (Promises, Async/Await, Callbacks)</li>
                <li className="py-2">Closures & Scope</li>
                <li className="py-2">Prototype & Inheritance (OOP in JavaScript)</li>
                <li className="py-2">ES6+ Features</li>
                <li  className="py-2">Higher-Order Functions & Functional Programming</li>
        </span>,
        courseDescription: `A JavaScript course covers fundamentals like variables, functions, loops, and DOM manipulation.
                            It includes ES6+ features, asynchronous programming, event handling, and APIs. Advanced topics may include frameworks, 
                            Node.js, and testing. Hands-on projects enhance practical skills for web and full-stack development.`,
        mainContant:'Course Content',
      
  },
  cloud: {
      image: "/assets/sliders/cloudCourses.jpg",
      headLine:'Cloud Architecture Essentials',
        title: "Course Description",
        description: `Cloud architecture is the design of computing systems in cloud environments, 
                        enabling scalable, flexible, and cost-efficient IT infrastructure. It includes components like compute, 
                        storage, networking, and security, delivered via cloud service models: IaaS, PaaS, and SaaS. 
                        Cloud architectures leverage virtualization, containerization (e.g., Docker, Kubernetes), and microservices for efficiency. 
                        Key principles include scalability, high availability, fault tolerance, and automation. Public, private, hybrid, 
                        and multi-cloud strategies cater to different needs. Leading providers like AWS, Azure, and Google Cloud offer tools for compute power, 
                        databases, AI, and DevOps. 
                        Cloud-native applications enhance agility, improving deployment, security, and performance in modern enterprises.`,
        keyPointsHeading:'Key Concepts Covered Include:',
        keyPoints: <span>
            
                <li className="py-2">Cloud Service Models (IaaS, PaaS, SaaS)</li>
                <li className="py-2">Cloud Deployment Models (Public, Private, Hybrid, Multi-Cloud)</li>
                <li className="py-2">Scalability & High Availability</li>
                <li className="py-2">Security & Compliance in the Cloud</li>
                <li className="py-2">Serverless & Microservices Architecture</li>
        </span>,
        courseDescription: `A cloud architecture course covers computing models, virtualization, storage, networking, and security. 
                            It includes IaaS, PaaS, SaaS, containerization, microservices, and automation. 
                            Hands-on labs with AWS, Azure, or Google Cloud teach scalability, high availability, and DevOps for modern cloud solutions.`,
        mainContant:'Course Content',
      
  },
  python: {
      image: "/assets/sliders/pythonCourses.webp",
      headLine:'Full Stack Python Essentials',
      description: `Full Stack Python development involves building both the front-end 
        and back-end of web applications using Python-based technologies. It includes working with 
        frameworks like Django or Flask for the back-end, handling databases with PostgreSQL or MongoDB, 
        and creating interactive user interfaces with HTML, CSS, JavaScript, and frameworks like React or Vue.js. 
        Developers manage server-side logic, APIs, authentication, and deployment using tools like Docker, AWS, and CI/CD pipelines. 
        Full Stack Python developers need expertise in RESTful APIs, security, version control (Git), and agile methodologies. This role enables 
        seamless integration between databases, business logic, 
        and user experience for dynamic and scalable applications.`,
      keyPointsHeading:'Key Concepts Covered Include:',
        title: "Course Description",
        keyPoints: <span>
            
                <li className="py-2">Backend Development (Django/Flask)</li>
                <li className="py-2">Frontend Development (HTML, CSS, JavaScript, React)</li>
                <li className="py-2">Database Management (SQL & NoSQL)</li>
                <li className="py-2">RESTful APIs & Authentication</li>
                <li className="py-2">Deployment & DevOps</li>
        </span>,
        courseDescription: `A Python Full Stack Development course covers front-end (HTML, CSS, JavaScript, React) 
            and back-end (Python, Django/Flask, REST APIs, Databases) development. It includes database management (SQL & NoSQL), 
            authentication, and deployment using Docker, AWS, and Git. The course equips learners with industry-relevant skills to build, 
            deploy, and maintain dynamic web applications efficiently.`,
        mainContant:'Course Content',
      
  },
  DataScience: {
      image: "/assets/sliders/datascienceCourses.webp",
      headLine:'Data Science Essentials',
        title: "Course Description",
        description: `Data Science is an interdisciplinary field that combines statistics, machine learning,
            programming, and domain expertise to extract insights from data. It involves data collection, cleaning, 
            analysis, visualization, and predictive modeling using tools like Python, R, SQL, and AI frameworks.
            Key techniques include machine learning, deep learning, and natural language processing (NLP). 
            Data scientists work with big data technologies (Hadoop, Spark) and deploy models using cloud platforms. 
            Applications span healthcare, finance, marketing, and more, enabling data-driven decision-making. 
            With increasing data availability, Data Science is essential for solving complex problems and optimizing business 
            strategies through analytical insights and automation.`,
        keyPointsHeading:'Key Concepts Covered Include:',
        keyPoints: <span>
            
                <li className="py-2">Data Wrangling & Preprocessing</li>
                <li className="py-2">Machine Learning & AI</li>
                <li className="py-2">Statistics & Probability</li>
                <li className="py-2">Data Visualization & EDA</li>
                <li className="py-2">Big Data & Cloud Deployment</li>
        </span>,
        courseDescription: `Data Science is an interdisciplinary field that combines statistics, machine learning, 
            and programming to extract insights from data. It involves data collection, cleaning, analysis, visualization, 
            and predictive modeling using tools like Python, R, SQL, and AI frameworks. Data science is widely used in business, 
            healthcare, finance, and technology to drive decision-making and automation.`,
        mainContant:'Course Content',
      
  },
  
};

export default function CoursePage({ params }: { params: { courseId: string } }) {
  const course = courseData[params.courseId];

  if (!course) {
    return notFound();
  }

  return (
    
    <>
        <div className="bg-gray-100 h-full pb-14">
            <div className="bg-gray-100 h-96 flex items-center justify-center">
                <img src={course.image} alt={course.title} className="h-5/6 w-3/6 shadow-lg shadow-blue-300/50" />
            </div>
            <div className="max-w-7xl mx-auto px-4  flex-col justify-center sm:px-6 lg:px-8 py-12">
                <div className="flex flex-col items-center">
                    <h1 className="text-4xl font-extrabold text-gray-900">{course.headLine}</h1>
                    <p className="mt-4 text-center text-justify text-gray-900">{course.description}</p>
                </div>
                <div className="mt-10">
                    <div className=" flex justify-center lg:space-x-8 grid gap-4 sm:grid-cols-1 lg:grid-cols-2">
                        <div className="bg-white flex w-80 justify-center shadow rounded-lg lg:ms-64">
                            <div className="p-6">
                                <h2 className="text-lg font-semibold text-gray-900">{course.keyPointsHeading}</h2>
                                <div className="mt-3 text-sm text-gray-500">
                                    <ul className="list-disc list-inside">{course.keyPoints}</ul>
                                </div>
                            </div>
                        </div>
                        <div className="bg-white flex sm:w-80 justify-center lg:w-96 shadow rounded-lg">
                            <div className="p-5">
                                <h2 className="text-lg font-semibold text-gray-900">Course Details</h2>
                                <div className="mt-3 text-sm text-justify text-gray-500">{course.courseDescription}</div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            <CourseDropdown/>
        </div>
    </>
  );
}
