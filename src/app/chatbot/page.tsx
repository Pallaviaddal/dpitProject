"use client";
import React, { useState } from "react";
import OpenAi from "openai";

const openai = new OpenAi({
  apiKey: process.env.NEXT_PUBLIC_OPENAI_API_KEY || "", // Ensure a default if key is undefined
  dangerouslyAllowBrowser: true,
});

export default function ChatBot() {
  const [userInput, setUserInput] = useState<string>("");
  const [chatHistory, setChatHistory] = useState<{ role: 'user' | 'assistant'; content: string }[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(false);

  const handleUserInput = async () => {
    setIsLoading(true);
    setChatHistory((prevChat) => [
      ...prevChat,
      { role: "user", content: userInput },
    ]);

    try {
      const chatCompletion = await openai.chat.completions.create({
        messages: [...chatHistory, { role: "user", content: userInput }],
        model: "gpt-3.5-turbo",
      });

      setChatHistory((prevChat) => [
        ...prevChat,
        {
          role: "assistant",
          content: chatCompletion.choices[0].message.content ?? "",
        },
      ]);
    } catch (error) {
      console.error("Error with OpenAI API:", error);
      setChatHistory((prevChat) => [
        ...prevChat,
        { role: "assistant", content: "Sorry, something went wrong." },
      ]);
    } finally {
      setUserInput("");
      setIsLoading(false);
    }
  };

  return (
    <div className="bg-gray-100 min-h-screen flex flex-col justify-center items-center">
      <div className="w-full max-w-screen-md bg-white p-4 rounded-lg shadow-md">
        <div className="mb-4">
          <div className="text-4xl font-bold text-blue-800 mb-2">
            Chatbot Assistant
          </div>
          <p className="text-gray-600 text-lg">
            Welcome to the future of AI-powered Assistant. Ask me anything!!!
          </p>
        </div>

        {/* Chat History */}
        <div className="mb-4" style={{ height: "400px", overflow: "auto" }}>
          {chatHistory.map((message, index) => (
            <div key={index}>
              <div className={`${message.role === 'user' ? 'text-left' : 'text-right'} mb-2`}>
                {/* You can use this space for additional styling or avatars */}
              </div>
              <div
                className={`rounded-full p-2 max-w-md mx-4 inline-block ${
                  message.role === 'user' ? 'bg-blue-300 text-blue-800' : 'bg-green-300 text-green-800'
                }`}
              >
                {message.role === 'user' ? 'H' : 'A'}
              </div>
              <div
                className={`max-w-md mx-4 my-4 inline-block ${
                  message.role === 'user' ? 'bg-blue-100 text-blue-800' : 'bg-green-100 text-green-800'
                } p-2 rounded-md`}
              >
                {message.content}
              </div>
            </div>
          ))}
        </div>

        {/* User Input Section */}
        <div className="flex">
          <input
            type="text"
            placeholder="Ask me something..."
            value={userInput}
            onChange={(e) => setUserInput(e.target.value)}
            className="flex-1 p-2 rounded-l-lg"
          />
          <button
            onClick={handleUserInput}
            disabled={isLoading}
            className={`p-2 rounded-r-lg ${isLoading ? 'bg-gray-500' : 'bg-blue-500 hover:bg-blue-600'} text-white`}
          >
            {isLoading ? "Loading..." : "Ask"}
          </button>
        </div>
      </div>
    </div>
  );
}
