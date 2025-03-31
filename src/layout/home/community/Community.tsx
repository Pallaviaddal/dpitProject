'use client'
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import React, { SetStateAction, useState } from "react";
import emailjs from '@emailjs/browser'
import { useRouter } from "next/navigation"; 


function Community() {
    const [email, setEmail] = useState("");
    const router = useRouter();

    const [showPopup, setShowPopup] = useState(false);
    const [message, setMessage] = useState<string | undefined>("");

    const validateEmail = (email: string) => {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/; // Basic email validation
        return emailRegex.test(email);
    }

    
  
    
    const handleCloseChat = () => {
        setShowPopup(false)
    }
    
    const handleEmailChange = (e: { target: { value: SetStateAction<string>; }; }) => {
        setEmail(e.target.value);
        setMessage(""); // Clear previous messages
    };
    
    const handleSubscribe = (e: { preventDefault: () => void; }) => {
        e.preventDefault();
        if (!email.trim()) {
            setMessage("⚠️ Please enter a valid email.");
            setShowPopup(false);
        } else if (!validateEmail(email)) {
            setMessage("⚠️ Email must contain '@', '.', and a valid domain (e.g., .com, .org).");
            setShowPopup(false);
        } else {
            setMessage(""); // Clear error message
            setShowPopup(true); // Show the popup
        }
    };
    const sendEmail = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault(); // Prevent default form submission
        emailjs.sendForm('service_rao5toe', 'template_hlvyn1f', e.currentTarget, '5ISGpf489MjrKOJ6O')
            .then(() => {
                console.log("Email sent successfully!");
                router.push('https://www.linkedin.com/groups/14589161/'); 
            })
            .catch((error) => {
                console.error("Email sending failed:", error);
            });
    }

    const handleLink = () => {
        alert("Handle link logic can be implemented here if needed.");
    }
    
    return (
        <>
            <div className="flex justify-center w-full bg-gray-100 py-24">
                <div className="flex flex-col items-center justify-center w-full">
                    <h3 className="text-4xl text-center font-bold tracking-tight">
                        Join Our Community
                    </h3>
                    <p className="text-md mt-2 ps-5 text-muted-foreground">
                        Enter your email address to register for our newsletter subscription!
                    </p>
                    <form className="relative lg:flex justify-center my-5 lg:gap-2" >
                        <Input
                            type="email"
                            placeholder="Enter your email"
                            className="p-2 w-full mt-2  pr-12 lg:w-80 rounded-md border border-gray-300 focus:outline-none focus:ring-2 focus:ring-primary"
                            value={email}
                            onChange={handleEmailChange}
                            required
                        />
                        {message && (
                            <p className={`text-sm mt-1 ${message.includes("⚠️") ? "text-red-500" : "text-green-500"}`}>
                                {message}
                            </p>
                        )}
                        <Button
                            type="submit"
                            className={`bg-orange-600  py-2 px-14 hover:bg-teal-600 text-white rounded-full focus:outline-none focus:ring-2 focus:ring-primary  ${!email.trim() ? "bg-orange-400 mt-2 me-2 cursor-not-allowed" : "bg-orange-600 mt-2 me-2 text-white"}`}
                            onClick={handleSubscribe}
                            disabled={!email.trim()}
                        >
                            Subscribe
                        </Button>
                    </form>
                    {showPopup && (
                        <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center">
                            <div className="bg-white p-6 rounded-lg shadow-lg w-96">
                                <div className="flex justify-between">
                                    <p className="text-gray-600">Please complete your details below:</p>
                                    <button onClick={handleCloseChat} className="text-gray-500 text-xl hover:text-black">
                                        ✖
                                    </button>
                                </div>
                                <form className="flex flex-col mt-4" onSubmit={sendEmail}>
                                    <label className="text-md font-bold">Name:</label>
                                    <input type="text" name='name' placeholder="Enter your name" className="p-2 border rounded-md" required />

                                    <label className="text-md mt-2 font-bold">Phone:</label>
                                    <input type="tel" name='phone' placeholder="Enter your phone" className="p-2 mb-2 border rounded-md" required pattern="[0-9]{10}" />

                                    <label htmlFor="email" className="text-md mt-2 font-bold">email:</label>
                                    <input type="email" id="email" name='email' value={email} placeholder="Enter your email" className="p-2 mb-2 border rounded-md" disabled />

                                    <label className="text-md mt-2 font-bold">Education Status:</label>
                                    <input type="text" name='estatus' placeholder="Enter your education status" className="p-2 border rounded-md" required />

                                    <label className="text-md mt-2 font-bold">Select Course:</label>
                                    <select name='courses' className="p-2 border rounded-md mt-2" required>
                                        <option value="Python">Python</option>
                                        <option value="Web Development">Web Development</option>
                                        <option value="Digital Marketing">Digital Marketing</option>
                                        <option value="Data Engineering">Data Engineering</option>
                                    </select>

                                    <div className="">
                                        <button type="submit" onClick={handleLink} className="bg-orange-500 text-white p-2 rounded-md mt-4 hover:bg-teal-600">
                                            Submit
                                        </button>

                                    </div>
                                </form>
                            </div>
                        </div>
                    )}

                </div>
            </div>

        </>
    );
}

export default Community;

function then(arg0: () => void) {
    throw new Error("Function not implemented.");
}

