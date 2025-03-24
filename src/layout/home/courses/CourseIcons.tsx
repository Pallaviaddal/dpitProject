import React from 'react'
import { Atom,Cloud } from 'lucide-react';
import { FaJs,FaHtml5,FaCss3Alt,FaPython   } from "react-icons/fa";

function CourseIcons() {
  return (
    <>
        <div className='bg-gray-50 pt-10'>
            <div className='grid gap-6 md:grid-cols-2 md:gap-10 container max-w-7xl mx-auto'>
                <div className='text-center flex-col justify-center'>
                    <h1 className='lg:text-4xl text-2xl  md:w-96 md:px-10 font-bold'>Technologies You Will Learn</h1>
                </div>
                <div className='flex gap-10 justify-center text-gray-300 lg:gap-10 lg:pe-20 flex-wrap lg:flex-nowrap'>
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