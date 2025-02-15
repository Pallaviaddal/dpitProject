import React from "react";
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from "../ui/card";
import Image from "next/image";

const CourseCard = () => {
  return (
    <div className="">
      <Card className="rounded-xl">
        <CardHeader className="p-0 rounded-2xl">
          <Image
            className="rounded-tr-md rounded-tl-md object-cover"
            src={"/assets/sliders/1.jpg"}
            alt="hero image"
            width={500}
            height={300}
          />
        </CardHeader>
        <CardContent className="p-2">
          <CardTitle>Card Title</CardTitle>
          <CardDescription>Card Description</CardDescription>
          <p>Card Content</p>
        </CardContent>
        <CardFooter>
          <p>Card Footer</p>
        </CardFooter>
      </Card>
    </div>
  );
};

export default CourseCard;
