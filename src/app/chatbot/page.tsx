'use client';

import { useState, useEffect, JSX, SetStateAction, ChangeEvent } from 'react';
import { Bot, User, Send } from 'lucide-react';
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
      - <Link href="courses" className="text-teal-500 hover:text-blue-500">Courses</Link>
      <br />
      - <Link href="about" className="text-teal-500 hover:text-blue-500">Feature</Link>
      <br />
      - <Link href="/contact" className="text-teal-500 hover:text-blue-500">Contact</Link>
      <br />
      - <Link href="/instructors" className="text-teal-500 hover:text-blue-500">Instructor</Link>
      <br />
      - <Link href="/contact" className="text-teal-500 hover:text-blue-500">Contact information</Link>
      <br />
      Or click one of the quick options Above.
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
      - <Link href="/courses/web-development" className="text-teal-500 hover:text-blue-500">Web Development</Link>
      <br />
      - <Link href="/courses/data-science" className="text-teal-500 hover:text-blue-500">Data Science</Link>
    </span>
  ),
  instructor: "Python (Rajashekar)\nWeb Development (Banesh)\nData Science (Rajashekar)"
};
function Home() {
  const [showPopup, setShowPopup] = useState(false);
  

    const [input, setInput] = useState('');
    const [messages, setMessages] = useState<Array<{ type: 'user' | 'bot'; text: string | JSX.Element }>>([]);
  
    useEffect(() => {
      setMessages([
        { type: 'bot', text: "Hello! How can I assist you today?" }
      ]);
    }, []);
  
    const handleSubmit = (e: React.FormEvent) => {
      e.preventDefault();
      if (!input.trim()) return;
  
      const userMessage = { type: 'user' as const, text: input };
      const userInputLower = input.toLowerCase();
      
      let matched = false;
      let botResponse: string | JSX.Element = '';
      
      Object.entries(prompts).forEach(([key, value]) => {
        if (userInputLower.includes(key.toLowerCase())) {
          botResponse = value;
          matched = true;
        }
      });
      
      if (!matched) {
        botResponse = "I'm not sure I understand. Let me help you with some options.\n\n" + prompts.help;
      }
      
      const botMessage = { type: 'bot' as const, text: botResponse };
      setMessages(prev => [...prev, userMessage, botMessage]);
      setInput('');
    };
  
    const handleQuickOption = (option: keyof typeof prompts) => {
      const userMessage = { type: 'user' as const, text: option };
      const botMessage = { type: 'bot' as const, text: prompts[option] };
      setMessages(prev => [...prev, userMessage, botMessage]);
    };
  

  function handleSubscribe(event: React.MouseEvent<HTMLButtonElement>): void {
    throw new Error('Function not implemented.');
  }

  function handleEmailChange(event: ChangeEvent<HTMLInputElement>): void {
    throw new Error('Function not implemented.');
  }

  return (
    <>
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
            <div className="min-h-screen bg-gradient-to-b from-gray-50 to-gray-100 dark:from-gray-900 dark:to-gray-800 p-4">
              <div className="max-w-3xl mx-auto space-y-8">
                <div className="text-center space-y-2">
                  <h1 className="text-4xl font-bold text-gray-900 dark:text-white">
                    AI Assistant
                  </h1>
                  <p className="text-gray-500 dark:text-gray-400">
                    Ask me anything
                  </p>
                </div>

                <Card className="p-6">
                  <div className="space-y-4">
                    <div className="space-y-4 mb-6 h-[400px] overflow-y-auto">
                      {messages.map((message, index) => (
                        <div
                          key={index}
                          className={`flex ${message.type === 'user' ? 'justify-end' : 'justify-start'
                            }`}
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

                    <div className="flex flex-wrap gap-2 mb-4">
                      <Button variant="outline" size="sm" onClick={() => handleQuickOption('help')}>
                        Help
                      </Button>
                      <Button variant="outline" size="sm" onClick={() => handleQuickOption('courses')}>
                        Courses
                      </Button>
                      <Button variant="outline" size="sm" onClick={() => handleQuickOption('instructor')}>
                        Instructors
                      </Button>
                      <Button variant="outline" size="sm" onClick={() => handleQuickOption('features')}>
                        Features
                      </Button>
                      <Button variant="outline" size="sm" onClick={() => handleQuickOption('contact')}>
                        Contact
                      </Button>
                    </div>

                    <form onSubmit={handleSubmit} className="flex gap-2">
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
                </Card>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

export default Home;
