import { MessageCircle } from 'lucide-react';
import Link from 'next/link';

const FloatingChatBot = () => {
  return (
    <Link
      href="/chatbot"
      className="fixed bottom-5 right-5 bg-teal-600 text-white p-4 rounded-full shadow-lg hover:bg-teal-700 transition-all"
    >
      <MessageCircle  size={32} />
    </Link>
  );
};

export default FloatingChatBot;
