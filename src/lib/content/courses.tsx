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
      "https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=800&auto=format&fit=crop&q=60",
    rating: "4.8",
    instructor: "Manideep",
    href : "/react",
  },
  {
    id: "javascript",
    title: "Full Stack JavaScript",
    description: "Build complete applications with Node.js, Express, and MongoDB",
    image:
      "https://images.unsplash.com/photo-1627398242454-45a1465c2479?w=800&auto=format&fit=crop&q=60",
    rating: "4.9",
    instructor: "Manideep",
    href : "/courses2/FullStackJavaScript",

  },
  {
    id: "cloud",
    title: "Cloud Architecture",
    description: "Learn AWS, Azure, and Google Cloud Platform fundamentals",
    image:
      "https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=800&auto=format&fit=crop&q=60",
      rating: "4.7",
      instructor: "Rajasekhar",
      href : "/courses3/CloudArchitecture",
  },
];

export default courses;
