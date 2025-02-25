const courses: {
  id: string;
  title: string;
  description: string;
  image: string;
  rating: string;
  instructor: string;
}[] = [
  {
    id: "1",
    title: "Advanced React Development",
    description: "Master modern React with hooks, context, and advanced patterns",
    image:
      "https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=800&auto=format&fit=crop&q=60",
    rating: "4.8",
    instructor: "Manideep",
  },
  {
    id: "2",
    title: "Full Stack JavaScript",
    description: "Build complete applications with Node.js, Express, and MongoDB",
    image:
      "https://images.unsplash.com/photo-1627398242454-45a1465c2479?w=800&auto=format&fit=crop&q=60",
    rating: "4.9",
    instructor: "Manideep",
  },
  {
    id: "3",
    title: "Cloud Architecture",
    description: "Learn AWS, Azure, and Google Cloud Platform fundamentals",
    image:
      "https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=800&auto=format&fit=crop&q=60",
      rating: "4.7",
      instructor: "Rajasekhar",
  },
];

export default courses;
