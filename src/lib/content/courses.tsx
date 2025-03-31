const courses: {
  id: string;
  title: string;
  description: string;
  image: string;
  rating: string;
  instructor: string;
  href?: string;
}[] = [
  {
    id: "react",
    title: "Advanced React Development",
    description: "Master modern React with hooks, context, and advanced patterns",
    image:
      "/assets/sliders/react.avif",
    rating: "4.8",
    instructor: "Manideep",
    href : "/react",
  },
  {
    id: "javascript",
    title: "Full Stack JavaScript",
    description: "Build complete applications with Node.js, Express, and MongoDB",
    image:
      "/assets/sliders/java script.jpg",
    rating: "4.9",
    instructor: "Manideep",
    href : "/courses2/FullStackJavaScript",

  },
  {
    id: "cloud",
    title: "Cloud Architecture",
    description: "Learn AWS, Azure, and Google Cloud Platform fundamentals",
    image:
      "/assets/sliders/cloud.webp",
      rating: "4.7",
      instructor: "Rajasekhar",
      href : "/courses3/CloudArchitecture",
  },
  {
    id: "python",
    title: "Full Stack Python",
    description: "Learn AWS, Azure, and Google Cloud Platform fundamentals",
    image:
      "/assets/sliders/python.webp",
      rating: "4.7",
      instructor: "Rajasekhar",
      href : "/courses3/CloudArchitecture",
  },
  {
    id: "DataScience",
    title: "Data Science",
    description: "Learn AWS, Azure, and Google Cloud Platform fundamentals",
    image:
      "/assets/sliders/datascience.jpg",
      rating: "4.7",
      instructor: "Rajasekhar",
      href : "/courses3/CloudArchitecture",
  },
];

export default courses;
