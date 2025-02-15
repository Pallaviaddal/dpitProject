"use client";
import { Navigation, Pagination, A11y } from "swiper/modules";

import { Swiper, SwiperSlide } from "swiper/react";

// Import Swiper styles
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import "swiper/css/scrollbar";

import Image from "next/image";

const slides = [
  {
    image: "https://images.unsplash.com/photo-1633356122544-f134324a6cee",
    title: "Data Pulse Info Tech",
  },
  {
    image: "https://images.unsplash.com/photo-1627398242454-45a1465c2479",
    title: "Data Pulse Info Tech",
  },
  {
    image: "https://images.unsplash.com/photo-1451187580459-43490279c0fa",
    title: "Data Pulse Info Tech",
  },
];

const HeroSlider = () => {
  return (
    <div className="">
      <Swiper
        className=""
        modules={[Navigation, Pagination, A11y]}
        spaceBetween={50}
        slidesPerView={1}
        loop={true}
        navigation
        pagination={{ clickable: true }}
        scrollbar={{ draggable: true }}
        onSwiper={() => {}}
        onSlideChange={() => {}}
      >
        {slides.map((slide, index) => (
          <SwiperSlide key={index} className="h-full">
            <div className="relative min-h-[80vh]">
              <div className="absolute inset-0 w-full h-full bg-black bg-opacity-50"></div>
              <Image fill className="object-cover" src={slide.image} alt="hero image" />
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
};

export default HeroSlider;
