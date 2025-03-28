
import Link from 'next/link'
import React from 'react'
import "./Style.css";


function page() {
  return (
    <>
        <div className='bgContainer'>
            <div className='container max-w-7xl mx-auto '>
                <div className='flex justify-center py-10'>
                    <img
                        alt="DPI Logo"
                        src="https://res.cloudinary.com/diht3xqze/image/upload/v1740121472/logo-Photoroom_odsita.png"
                        width={"300"} className=''
                    />
                </div>
                <div className='bg-white max-w-xl md:mx-auto mx-5 justify-center shadow rounded-lg conatiner'>
                    <div className='bg-teal-600 w-xl mx-auto container text-center py-14 shadow-sm rounded-t-lg font-poppins'>
                        <p className='text-7xl' style={{fontFamily: `"Cookie", cursive`}}>Thank You!</p>
                    </div> 
                    <div className='md:pt-10 md:px-10 text-start text-sm'>
                        <p className='px-4 py-5 md:px-0 lg:pb-5'>Thank you for your trust in <span className='font-bold px-1'>Data Pulse InfoTech! </span> 
                            We are committed to bridging the gap between academics and industry, 
                            empowering learners with real-world skills. Stay connected for innovation and growth!</p>
                    </div>
                    <div className='flex justify-center md:pb-10 pt-5 pb-5  md:pt-0'>
                        <button className='border px-10 py-2 bg-orange-500 text-lg rounded-full hover:bg-teal-600 hover:text-white'>
                            <Link href={'/'}>Back</Link>
                        </button>
                    </div>
                </div>

            </div>
        </div>
    </>
  )
}

export default page