/* eslint-disable @next/next/no-img-element */
import React from "react";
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

export default function CourseCard1({ id, title, description, rating, image }: CourseCard1Props) {
  return (
    <Card key={id} className="flex flex-col">
      <img src={image} alt={title} className="w-full h-64 object-cover rounded-t-lg" />
      <CardHeader>
        <CardTitle>{title}</CardTitle>
        <CardDescription>{description}</CardDescription>
      </CardHeader>
      <CardContent>
        <StarRating rating={Number(rating)} />
      </CardContent>
      <CardFooter className="mt-auto">
        <Button className="w-full">View Course</Button>
      </CardFooter>
    </Card>
  );
}
