'use client';

import { useState, useEffect, JSX } from 'react';
import { Bot, User, Send, MessageCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import Link from 'next/link';

const prompts = {
  help: (
    <span>
      I'm here to help! Please let me know what you need assistance with.
      <br />
      You can ask me about:
      <br />
      - <Link href="/courses" className="text-teal-500 hover:text-blue-500">Courses</Link>
      <br />
      - <Link href="/about" className="text-teal-500 hover:text-blue-500">Feature</Link>
      <br />
      - <Link href="/contact" className="text-teal-500 hover:text-blue-500">Contact</Link>
      <br />
      - <Link href="/instructors" className="text-teal-500 hover:text-blue-500">Instructor</Link>
      <br />
      Or click one of the quick options above.
    </span>
  ),
  features: "Our main features include:\n- 24/7 Support\n- Quick Response Time\n- Expert Assistance",
  contact: "You can reach us at info@datapulseinfotech.com or call us at +91 8309048425.",
  courses: (
    <span>
      We are providing courses like:
      <br />
      - <Link href="/courses/python" className="text-teal-500 hover:text-blue-500">Python</Link>
      <br />
      - <Link href="/courses/javascript" className="text-teal-500 hover:text-blue-500">Java Script</Link>
      <br />
      - <Link href="/courses/DataScience" className="text-teal-500 hover:text-blue-500">Data Science</Link>
      <br />
      - <Link href="/courses/cloud" className="text-teal-500 hover:text-blue-500">Cloud Architecture</Link>
      <br />
      - <Link href="/courses/react" className="text-teal-500 hover:text-blue-500">React js</Link>
    </span>
  ),
  instructor: "Python (Rajashekar)\nJava Script (Banesh)\nData Science (Rajashekar)\nReact js (Manideep)\nCloud Architecture (Rajashekar)"
};

function FloatingChatBot() {
  const [showPopup, setShowPopup] = useState(false);
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState<Array<{ type: 'user' | 'bot'; text: string | JSX.Element }>>([]);
  
  useEffect(() => {
    setMessages([{ type: 'bot', text: "Hello! How can I assist you today?" }]);
  }, []);

  const handleOpenChat = () => {
    setShowPopup(true);
  };

  const handleCloseChat = () => {
    setShowPopup(false);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim()) return;
  
    const userMessage = { type: 'user' as const, text: input };
    const userInputLower = input.toLowerCase();
  
    let botResponse: string | JSX.Element = '';
    if (userInputLower === 'hi' || userInputLower === 'hii') {
      botResponse = "Hi! How can I assist you today?";
    }
    else if(userInputLower === 'hello') {
      botResponse = "Hello! How can I assist you today?";
    }
    else {
      let matched = false;
      Object.entries(prompts).forEach(([key, value]) => {
        if (userInputLower.includes(key.toLowerCase())) {
          botResponse = value;
          matched = true;
        }
      });
      if (!matched) {
        botResponse = (
          <span>
            I'm not sure I understand. Let me help you with some options below:
            <br />
            {prompts.help}
          </span>
        );
      }
    }
  
    const botMessage = { type: 'bot' as const, text: botResponse };
    setMessages(prev => [...prev, userMessage, botMessage]);
    setInput('');
  };


  return (
    <>
      <button
        type="button"
        className="fixed bottom-5 right-5 bg-teal-600 text-white p-4 rounded-full shadow-lg hover:bg-teal-700 transition-all"
        onClick={handleOpenChat}
      >
        <MessageCircle size={32} />
      </button>

      {showPopup && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-end p-3 lg:items-end items-center lg:pb-24">
          <div className="bg-white p-6 rounded-lg shadow-lg w-96">
            
            <div className="flex justify-between items-center">
              <h3 className="text-lg font-bold">💬 Data Pluse Assistance</h3>
              <button onClick={handleCloseChat} className="text-gray-500 hover:text-black">
                ✖
              </button>
            </div>
            <div className="mt-4 h-[400px] overflow-y-auto space-y-4">
              {messages.map((message, index) => (
                <div
                  key={index}
                  className={`flex ${message.type === 'user' ? 'justify-end' : 'justify-start'}`}
                >
                  <div
                    className={`flex items-start gap-3 rounded-lg p-4 max-w-[90%] ${message.type === 'user'
                        ? 'bg-green-300 text-black-foreground'
                        : 'bg-muted'
                      }`}
                  >
                    {message.type === 'user' ? (
                      <User className="w-5 h-5 mt-1" />
                    ) : (
                      <Bot className="w-5 h-5 mt-1" />
                    )}
                    <p className="whitespace-pre-wrap">{message.text}</p>
                  </div>
                </div>
              ))}
            </div>
            <div className="flex flex-wrap gap-2 mt-4">
              <Button variant="outline" size="sm" onClick={() => setMessages([...messages, { type: 'user', text: 'help' }, { type: 'bot', text: prompts.help }])}>
                Help
              </Button>
              <Button variant="outline" size="sm" onClick={() => setMessages([...messages, { type: 'user', text: 'courses' }, { type: 'bot', text: prompts.courses }])}>
                Courses
              </Button>
              <Button variant="outline" size="sm" onClick={() => setMessages([...messages, { type: 'user', text: 'instructor' }, { type: 'bot', text: prompts.instructor }])}>
                Instructors
              </Button>
              <Button variant="outline" size="sm" onClick={() => setMessages([...messages, { type: 'user', text: 'features' }, { type: 'bot', text: prompts.features }])}>
                Features
              </Button>
              <Button variant="outline" size="sm" >
                <Link href={'/contact'}>Contact</Link>  
              </Button>
              <Button  variant="outline" size="sm" >
                <Link href={'https://chat.whatsapp.com/HQy3xVIeHnf4VXyJMXbzhy'}>Other</Link>
              </Button>
            </div>
            <form onSubmit={handleSubmit} className="flex gap-2 mt-4">
              <Input
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Type your message..."
                className="flex-1"
              />
              <Button type="submit" size="icon">
                <Send className="h-4 w-4" />
              </Button>
            </form>
          </div>
        </div>
      )}
    </>
  );
}

export default FloatingChatBot;
