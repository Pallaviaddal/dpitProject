import React from 'react';
import "./Style.css";
import Link from 'next/link';
function Details() {
    const courseDetails = [
        {
            title: "Experience",
            description: "Lorem ipsum dolor sit amet, consec tetur adipis cing elit. Ut elit tellus, luctus nec ullam corper mattis, pulvinar dapibus.",
        },
        {
            title: "Education",
            description: "Lorem ipsum dolor sit amet, consec tetur adipis cing elit. Ut elit tellus, luctus nec ullam corper mattis, pulvinar dapibus.",
        },
        {
            title: "Certificate",
            description: "Lorem ipsum dolor sit amet, consec tetur adipis cing elit. Ut elit tellus, luctus nec ullam corper mattis, pulvinar dapibus.",
        },
    ];
  return (
    <>
        <div className="aboutCourse">
            <div className="aboutBackgrund">
                <div className="grid gap-6 lg:grid-cols-4 lg:gap-4 pt-20  container max-w-7xl mx-auto">
                    {courseDetails.map((detail, index) => (
                        <div className="pt-4" key={index}>
                            <div className='px-10 lg:py-0'>
                                <h3 className="text-xl text-gray-900 font-bold">{detail.title}</h3>
                                <p className='py-5'>{detail.description}</p>
                            </div> 
                        </div>
                    ))}
                    <div className='px-10 lg:px-0'>
                        <div className='bg-white text-gray-900 p-5 flex-col '>
                            <p className='text-sm py-5 text-muted-foreground'>Study at Your Own Pace</p>
                            <h1 className='text-lg font-semibold'>Boost your Career by Learning Skills in High Demand</h1>
                            <div className='mt-3'>
                                <Link href={'/'} className='text-sm text-orange-500 flex justify-start'><span className='pt-1'>GET STRATED</span></Link>
                            </div>
                        </div>  
                    </div>  
                </div>
            </div>
        </div>
    </>
  )
}

export default Details