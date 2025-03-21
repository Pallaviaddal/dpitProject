import React from 'react'
import { Atom,Cloud } from 'lucide-react';
import { FaJs,FaHtml5,FaCss3Alt,FaPython   } from "react-icons/fa";

function CourseIcons() {
  return (
    <>
        <div className='bg-gray-50 pt-10'>
            <div className='lg:justify-between items-center  px-6 md:pe-48 grid gap-5 grid-cols-12 md:flex'>
                <h1 className='lg:text-4xl text-2xl lg:w-2/6 md:w-96 lg:ps-32 font-bold'>Technologies You Will Learn</h1>
                <div className='flex justify-center md:ps-20 md:gap-10 flex-wrap gap-10 text-gray-300'>
                    <Atom size={'60px'}/>
                    <FaJs size={'60px'}/>
                    <Cloud  size={'60px'}/>
                    <FaHtml5  size={'60px'}/>
                    <FaCss3Alt   size={'60px'}/>
                    <FaPython   size={'60px'}/>
                </div>
            </div>
        </div>
    </>
  )
}

export default CourseIcons