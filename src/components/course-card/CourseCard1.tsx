/* eslint-disable @next/next/no-img-element */
import React from "react";
import Link from "next/link";
import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
  CardFooter,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import StarRating from "./StarRating";

interface CourseCard1Props {
  id: string;
  title: string;
  description: string;
  rating: string;
  image: string;
}

export default function CourseCard1({ id, title, description, rating, image}: CourseCard1Props) {
  return (
    <Card key={id} className="flex  flex-col transition delay-50 duration-200 ease-in-out hover:-translate-y-1 hover:scale-110 ">
      <img src={image} alt={title} className="w-full h-48" style={{borderTopLeftRadius: '8px',borderTopRightRadius:'8px'}} />
      <CardHeader>
        <CardTitle>{title}</CardTitle>
        <CardDescription>{description}</CardDescription>
      </CardHeader>
      <CardContent>
        <StarRating rating={Number(rating)} />
      </CardContent>
      <CardFooter className="mt-auto">
        <div className=" hover:bg-orange-500  bg-teal-600 px-3 py-1 rounded-full">
          <Link href={`/courses/${id}`} className="w-full text-gray-900">View Course</Link>
        </div>
        {/* <Button className="w-full">View Course</Button> */}
      </CardFooter>
    </Card>
  );
}
