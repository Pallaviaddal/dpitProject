import { notFound } from "next/navigation";
import { JSX } from "react";
import CourseDropdown from "./dropdown";
const courseData: Record<string, { title: string; description: string; image: string; headLine?: string; keyPointsHeading?: string; keyPoints?: string | JSX.Element; lastDescription?: string; mainContant?: string }> = {

  react: {
        image: "https://5.imimg.com/data5/SELLER/Default/2023/7/322900116/XE/OI/SN/107827373/react-js-development-service.jpg",
        headLine:'React Essentials',
        title: "Course Description",
        description: `Repellat perspiciatis cum! Doloremque ea viverra eu doloremque tellus 
                    aliqua gravida fuga dolorum augue, donec beatae. Class urna et
                    doloremque facilisis autem risus fuga nullam quibusdam, tortor 
                    deleniti, accumsan dolorem? Posuere hac? 
                    Tellus maiores ullam ullamcorper, nostrud 
                    lacinia veniam torquent? Consequuntur a lobortis 
                    magnam mollis ac, explicabo nobis, pretium omnis,
                    adipisci placerat, nostrum reiciendis? Illo natoque provident 
                    potenti ullamcorper quis hymenaeos lectus nobis nobis dui.`,
        keyPointsHeading:'Key Concepts Covered Include:',
        keyPoints: <span>
                <li>React Components</li>
                <li>React Hooks</li>
                <li>React Context</li>
                <li>React Router</li>
                <li>React Testing</li>
        </span>,
        lastDescription: `Risus vitae laoreet dictum, turpis dolor rhoncus nulla, in placerat dolor felis ut mi. 
        Morbi mattis elit eget mauris semper, quis ullamcorper velit facilisis.`,
        mainContant:'Course Content',
        
  },
  javascript: {
      image: "https://www.inovex.de/wp-content/uploads/2020/10/Zeichenfla%CC%88che-1.png",
      headLine:'Full Stack JavaScript Essentials',
        title: "Course Description",
        description: `Repellat perspiciatis cum! Doloremque ea viverra eu doloremque tellus 
                    aliqua gravida fuga dolorum augue, donec beatae. Class urna et
                    doloremque facilisis autem risus fuga nullam quibusdam, tortor 
                    deleniti, accumsan dolorem? Posuere hac? 
                    Tellus maiores ullam ullamcorper, nostrud 
                    lacinia veniam torquent? Consequuntur a lobortis 
                    magnam mollis ac, explicabo nobis, pretium omnis,
                    adipisci placerat, nostrum reiciendis? Illo natoque provident 
                    potenti ullamcorper quis hymenaeos lectus nobis nobis dui.`,
        keyPointsHeading:'Key Concepts Covered Include:',
        keyPoints: <span>
                <li>Asynchronous JavaScript (Promises, Async/Await, Callbacks)</li>
                <li>Closures & Scope</li>
                <li>Prototype & Inheritance (OOP in JavaScript)</li>
                <li>ES6+ Features</li>
                <li>Higher-Order Functions & Functional Programming</li>
        </span>,
        lastDescription: `Risus vitae laoreet dictum, turpis dolor rhoncus nulla, in placerat dolor felis ut mi. 
        Morbi mattis elit eget mauris semper, quis ullamcorper velit facilisis.`,
        mainContant:'Course Content',
      
  },
  cloud: {
      image: "https://static.vecteezy.com/system/resources/previews/005/879/539/non_2x/cloud-computing-modern-flat-concept-for-web-banner-design-man-enters-password-and-login-to-access-cloud-storage-for-uploading-and-processing-files-illustration-with-isolated-people-scene-free-vector.jpg",
      headLine:'Cloud Architecture Essentials',
        title: "Course Description",
        description: `Repellat perspiciatis cum! Doloremque ea viverra eu doloremque tellus 
                    aliqua gravida fuga dolorum augue, donec beatae. Class urna et
                    doloremque facilisis autem risus fuga nullam quibusdam, tortor 
                    deleniti, accumsan dolorem? Posuere hac? 
                    Tellus maiores ullam ullamcorper, nostrud 
                    lacinia veniam torquent? Consequuntur a lobortis 
                    magnam mollis ac, explicabo nobis, pretium omnis,
                    adipisci placerat, nostrum reiciendis? Illo natoque provident 
                    potenti ullamcorper quis hymenaeos lectus nobis nobis dui.`,
        keyPointsHeading:'Key Concepts Covered Include:',
        keyPoints: <span>
            
                <li>Cloud Service Models (IaaS, PaaS, SaaS)</li>
                <li>Cloud Deployment Models (Public, Private, Hybrid, Multi-Cloud)</li>
                <li>Scalability & High Availability</li>
                <li>Security & Compliance in the Cloud</li>
                <li>Serverless & Microservices Architecture</li>
        </span>,
        lastDescription: `Risus vitae laoreet dictum, turpis dolor rhoncus nulla, in placerat dolor felis ut mi. 
        Morbi mattis elit eget mauris semper, quis ullamcorper velit facilisis.`,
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
                    <div className="flex justify-center space-x-8">
                        <div className="bg-white flex w-80 justify-center shadow rounded-lg">
                            <div className="p-6">
                                <h2 className="text-lg font-semibold text-gray-900">{course.keyPointsHeading}</h2>
                                <div className="mt-3 text-sm text-gray-500">
                                    <ul className="list-disc list-inside">{course.keyPoints}</ul>
                                </div>
                            </div>
                        </div>
                        <div className="bg-white w-96 shadow rounded-lg">
                            <div className="p-6">
                                <h2 className="text-lg font-semibold text-gray-900">Course Details</h2>
                                <div className="mt-3 text-sm text-gray-500">{course.lastDescription}</div>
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
