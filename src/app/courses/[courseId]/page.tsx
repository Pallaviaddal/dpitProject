import { notFound } from "next/navigation";
import { JSX } from "react";
import CourseDropdown from "./dropdown";
const courseData: Record<string, { title: string; description: string; image: string; headLine?: string; keyPointsHeading?: string; keyPoints?: string | JSX.Element; courseDescription?: string; mainContant?: string }> = {

  react: {
        image: "https://5.imimg.com/data5/SELLER/Default/2023/7/322900116/XE/OI/SN/107827373/react-js-development-service.jpg",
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
                <li>React Components</li>
                <li>React Hooks</li>
                <li>React Context</li>
                <li>React Router</li>
                <li>React Testing</li>
        </span>,
        courseDescription: `A React.js course covers fundamentals like components, 
                        props, state, and lifecycle methods. It includes hooks, context API, 
                        routing, and API integration. Advanced topics may include Redux, performance optimization, 
                        and Next.js. Hands-on projects help learners build real-world applications efficiently.`,
        mainContant:'Course Content',
        
  },
  javascript: {
      image: "https://www.inovex.de/wp-content/uploads/2020/10/Zeichenfla%CC%88che-1.png",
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
                <li>Asynchronous JavaScript (Promises, Async/Await, Callbacks)</li>
                <li>Closures & Scope</li>
                <li>Prototype & Inheritance (OOP in JavaScript)</li>
                <li>ES6+ Features</li>
                <li>Higher-Order Functions & Functional Programming</li>
        </span>,
        courseDescription: `A JavaScript course covers fundamentals like variables, functions, loops, and DOM manipulation.
                            It includes ES6+ features, asynchronous programming, event handling, and APIs. Advanced topics may include frameworks, 
                            Node.js, and testing. Hands-on projects enhance practical skills for web and full-stack development.`,
        mainContant:'Course Content',
      
  },
  cloud: {
      image: "https://static.vecteezy.com/system/resources/previews/005/879/539/non_2x/cloud-computing-modern-flat-concept-for-web-banner-design-man-enters-password-and-login-to-access-cloud-storage-for-uploading-and-processing-files-illustration-with-isolated-people-scene-free-vector.jpg",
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
            
                <li>Cloud Service Models (IaaS, PaaS, SaaS)</li>
                <li>Cloud Deployment Models (Public, Private, Hybrid, Multi-Cloud)</li>
                <li>Scalability & High Availability</li>
                <li>Security & Compliance in the Cloud</li>
                <li>Serverless & Microservices Architecture</li>
        </span>,
        courseDescription: `A cloud architecture course covers computing models, virtualization, storage, networking, and security. 
                            It includes IaaS, PaaS, SaaS, containerization, microservices, and automation. 
                            Hands-on labs with AWS, Azure, or Google Cloud teach scalability, high availability, and DevOps for modern cloud solutions.`,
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
