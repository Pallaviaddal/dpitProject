'use client'
import { useState } from 'react'
import emailjs from '@emailjs/browser'
import { useRouter } from 'next/navigation';



function EmailFunction() {

    const router = useRouter();

    const sendEmail = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        emailjs.sendForm('service_3qhhvyk', 'template_jf7jd7c', e.currentTarget, '2SO6Rt6eiETxE74tN')
        router.push('/contactEmail')

    }

    return (
        <>
            <div className=" fixed inset-0 bg-slate-200 flex justify-center items-center">
                
                <div className="bg-white p-6 w-96 rounded-lg shadow-lg container max-w-7xl mx-auto">
                    <p className="text-gray-600 mt-2">Please complete your details below:</p>

                    <form className="flex flex-col mt-4" onSubmit={sendEmail}>
                        <label className="text-md font-bold">Name:</label>
                        <input type="text" name='name' placeholder="Enter your name" className="p-2 border rounded-md" required />

                        <label className="text-md mt-2 font-bold">Phone:</label>
                        <input type="tel" name='phone' placeholder="Enter your phone" className="p-2 mb-2 border rounded-md" required pattern="[0-9]{10}" />

                        <label className="text-md mt-2 font-bold">Email:</label>
                        <input type="email" name='email' placeholder="Enter your email" className="p-2 mb-2 border rounded-md" required />

                        <label className="text-md mt-2 font-bold">Select Course:</label>
                        <select name='courses' className="p-2 border rounded-md mt-2" required>
                            <option value="Python">Python</option>
                            <option value="Web Development">Web Development</option>
                            <option value="Digital Marketing">Digital Marketing</option>
                            <option value="Data Engineering">Data Engineering</option>
                            <option value="Data Engineering">Data Science</option>
                        </select>

                        <label htmlFor="onlineOffline" className="text-md mt-2 font-bold">Courses Status</label>
                        <div className='flex gap-6 justify-center pt-2'>
                            <span><input type="radio" className='' name="onlineOffline" id="onlineOffline" value={'Online'} />
                                <label htmlFor="onlineOffline" className='ps-2'>online</label></span>
                            <span><input type="radio" className='' name="onlineOffline" id="Offline" value={'Offline'} />
                                <label htmlFor="Offline" className='ps-2'>Offline</label></span>

                        </div>

                        <label htmlFor="datetime" className="text-md my-3  font-bold">Schedule Slot</label>
                        <input type="datetime-local" name="datetime" id="datetime" className="p-2 mb-2 border rounded-md" />


                        <div className='flex gap-5 justify-center'>
                            <button type="submit" className="bg-orange-500 text-white p-2 px-6 rounded-md mt-4 hover:bg-teal-600">
                                Register
                            </button>

                        </div>
                    </form>
                </div>
            </div>
        </>
    )
}

export default EmailFunction;