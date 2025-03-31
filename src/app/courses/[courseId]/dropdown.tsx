"use client";
import React, { useState } from "react";
import { useParams } from "next/navigation";
import { FaChevronDown, FaChevronUp } from "react-icons/fa";

const courseContent = [
  {
    id: "react",
    title: "Introduction to React",
    topics: ["JSX Basics", "Components & Props", "State & Hooks"],
  },
  {
    id: "javascript",
    title: "Introduction to Java Script",
    topics: ["call Backs", "prototypes & inheritance", "Promises"],
  },
  {
    id: "cloud",
    title: "Introduction and Basics of Cloud",
    topics: ["Scalability & High Availability", "Security & Compliance"],
  },
  {
    id: "python",
    title: "Python Full Stack",
    topics: ["Backend Development with Django or Flask", "Frontend Development with React.js"],
  },
  {
    id: "DataScience",
    title: "Data Science Fundamentals",
    topics: ["Machine Learning & AI", "Data Wrangling & Visualization"],
  },
  
];

const CoursePage = () => {
  const { courseId } = useParams();
  const selectedCourse = courseContent.find((course) => course.id === courseId);
  const [isOpen, setIsOpen] = useState(true);

  if (!selectedCourse) {
    return <h2 className="text-2xl font-bold text-center">Course not found</h2>;
  }

  return (
    <div className="max-w-2xl mx-auto p-4">
      <h2 className="text-3xl font-bold mb-6">{selectedCourse.title}</h2>

    
      <div className="border rounded-lg shadow-md">
        <div
          className="flex justify-between items-center p-4 cursor-pointer bg-gray-100"
          onClick={() => setIsOpen(!isOpen)} 
        >
          <div>
            <h3 className="font-semibold">{selectedCourse.title}</h3>
            <p className="text-sm text-gray-500">{selectedCourse.topics.length} Topics</p>
          </div>

          <button className="bg-orange-500 text-white px-4 py-2 rounded-md flex items-center">
            {isOpen ? "Collapse" : "Expand"}
            {isOpen ? <FaChevronUp className="ml-2" /> : <FaChevronDown className="ml-2" />}
          </button>
        </div>

        {isOpen && (
          <>
            <div className="bg-orange-400 text-white p-3">
              <p className="font-semibold flex items-center">
                📜 Lesson Content <span className="ml-auto text-sm">0% COMPLETE | {selectedCourse.topics.length} Steps</span>
              </p>
            </div>

            <div className="p-4">
              {selectedCourse.topics.map((topic, idx) => (
                <div key={idx} className="flex items-center py-2">
                  <span className="w-4 h-4 border-2 rounded-full mr-3"></span>
                  {topic}
                </div>
              ))}
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default CoursePage;
