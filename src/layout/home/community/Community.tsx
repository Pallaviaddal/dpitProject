import { SetStateAction, useState } from "react";

function Community() {
    const [email, setEmail] = useState("");
    const [message, setMessage] = useState("");
    const [showPopup, setShowPopup] = useState(false);

    const validateEmail = (email: string) => {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/; // Basic email validation
        return emailRegex.test(email);
    };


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

    return (
        <>
            {/* Community Section */}
            <div className="flex justify-center w-full bg-gray-100 py-24">
                <div className="flex flex-col items-center justify-center w-full">
                    <h3 className="text-4xl font-bold tracking-tight">
                        Join Our Community
                    </h3>
                    <p className="text-md mt-2 font-medium text-muted-foreground">
                        Enter your email address to register for our newsletter subscription!
                    </p>
                    <form className="w-full flex flex-col items-center">
                        <input
                            type="email"
                            placeholder="Enter your email"
                            className="p-2 w-80 mt-2 px-4 rounded-md border border-gray-300 focus:outline-none focus:ring-2 focus:ring-primary"
                            value={email}
                            onChange={handleEmailChange}
                            required
                        />
                        {message && (
                            <p className={`text-sm mt-1 ${message.includes("⚠️") ? "text-red-500" : "text-green-500"}`}>
                                {message}
                            </p>
                        )}
                        <button
                            type="submit"
                            className={`bg-orange-500 pt-2 pb-2 hover:bg-teal-600 text-white px-10 mt-2 rounded-full focus:outline-none focus:ring-2 focus:ring-primary 
                            ${!email.trim() ? "opacity-50 cursor-not-allowed" : ""}`}
                            onClick={handleSubscribe}
                            disabled={!email.trim()}
                        >
                            Subscribe
                        </button>
                    </form>
                </div>
            </div>

            {/* Popup - Only show when email is valid */}
            {showPopup && (
                <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center">
                    <div className="bg-white p-6 rounded-lg shadow-lg w-96">
                        <div className="flex justify-between items-center">
                            <h3 className="text-lg font-bold">🎉 Subscription Successful!</h3>
                            <button onClick={() => setShowPopup(false)} className="text-gray-500 hover:text-black">
                                ✖
                            </button>
                        </div>
                        <p className="text-gray-600 mt-2">Please complete your details below:</p>

                        {/* Form Inside Popup */}
                        <form className="flex flex-col mt-4">
                            <label className="text-md font-bold">Name:</label>
                            <input type="text" placeholder="Enter your name" className="p-2 border rounded-md" required />

                            <label className="text-md mt-2 font-bold">Phone:</label>
                            <input type="tel" placeholder="Enter your phone" className="p-2 mb-2 border rounded-md" required  pattern="[0-9]{10}"/>

                            <label className="text-md mt-2 font-bold">Email:</label>
                            <input type="email" value={email} className="p-2 border rounded-md bg-gray-100" disabled />

                            <label className="text-md mt-2 font-bold">Education Status:</label>
                            <input type="text" placeholder="Enter your education status" className="p-2 border rounded-md" required />

                            <label className="text-md mt-2 font-bold">Select Course:</label>
                            <select className="p-2 border rounded-md mt-2" required>
                                <option value="Python">Python</option>
                                <option value="Web Development">Web Development</option>
                                <option value="Digital Marketing">Digital Marketing</option>
                                <option value="Data Engineering">Data Engineering</option>
                            </select>

                            <button type="submit" className="bg-orange-500 text-white p-2 rounded-md mt-4 hover:bg-teal-600">
                                Submit
                            </button>
                        </form>
                    </div>
                </div>
            )}
        </>
    );
}

export default Community;
