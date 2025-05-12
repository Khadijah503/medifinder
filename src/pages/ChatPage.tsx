
import React, { useState } from 'react';
import { Send, Paperclip, Mic, Bot, User } from 'lucide-react';
import HeaderBar from '@/components/HeaderBar';
import NavBar from '@/components/NavBar';
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";

interface Message {
  id: string;
  text: string;
  isUser: boolean;
  time: string;
}

const ChatPage = () => {
  const [message, setMessage] = useState('');
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      text: "Bonjour ! J'ai besoin de vous poser une question sur un médicament, pouvez-vous m'aider ?",
      isUser: true,
      time: '9:29'
    },
    {
      id: '2',
      text: "Bonjour ! Je suis James et je vais vous aider avec vos questions. Quel médicament souhaitez-vous discuter ?",
      isUser: false,
      time: '9:30'
    }
  ]);

  const handleSendMessage = () => {
    if (message.trim() === '') return;

    const newMessage = {
      id: Date.now().toString(),
      text: message,
      isUser: true,
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    setMessages([...messages, newMessage]);
    setMessage('');

    // Simulate pharmacist response after a short delay
    setTimeout(() => {
      const responses = [
        "J'ai besoin de connaître quelques détails supplémentaires sur votre état. Pouvez-vous me dire quels symptômes vous ressentez ?",
        "Merci pour ces informations. Avez-vous des allergies connues à des médicaments ?",
        "Je comprends votre préoccupation. Ce médicament est généralement bien toléré, mais il peut y avoir quelques effets secondaires comme de la somnolence."
      ];
      
      const randomResponse = responses[Math.floor(Math.random() * responses.length)];
      
      const pharmacistReply = {
        id: (Date.now() + 1).toString(),
        text: randomResponse,
        isUser: false,
        time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };
      setMessages(prevMessages => [...prevMessages, pharmacistReply]);
    }, 1500);
  };

  return (
    <div className="h-screen flex flex-col pb-16">
      <HeaderBar showBackButton title="Chat avec un Pharmacien" />

      <div className="flex-1 overflow-y-auto bg-gray-50 px-4 py-4">
        <div className="bg-medifinder-light rounded-lg p-3 mb-6">
          <div className="flex items-center gap-2">
            <Avatar className="h-8 w-8 bg-medifinder-primary">
              <AvatarFallback className="bg-medifinder-primary text-white">
                <Bot size={16} />
              </AvatarFallback>
            </Avatar>
            <div className="flex flex-col">
              <span className="text-xs uppercase font-medium text-medifinder-primary">
                PharmBot
              </span>
              <span className="text-xs text-green-600">En ligne 24/7</span>
            </div>
          </div>
          <p className="text-sm mt-2">
            Bonjour ! Comment puis-je vous aider avec vos besoins en médicaments aujourd'hui ?
          </p>
        </div>

        {messages.map(msg => (
          <div
            key={msg.id}
            className={`mb-4 flex ${msg.isUser ? 'justify-end' : 'justify-start'}`}
          >
            {!msg.isUser && (
              <Avatar className="h-8 w-8 mr-2 bg-medifinder-secondary">
                <AvatarFallback className="bg-medifinder-primary text-white">
                  <Bot size={16} />
                </AvatarFallback>
              </Avatar>
            )}
            <div className={`max-w-[75%] rounded-t-lg ${msg.isUser ? 'bg-medifinder-primary text-white rounded-bl-lg' : 'bg-white rounded-br-lg shadow-sm'} p-3`}>
              <p className="text-sm">{msg.text}</p>
              <div className={`text-xs mt-1 ${msg.isUser ? 'text-medifinder-light' : 'text-gray-500'} text-right`}>
                {msg.time}
              </div>
            </div>
            {msg.isUser && (
              <Avatar className="h-8 w-8 ml-2">
                <AvatarFallback className="bg-gray-300">
                  <User size={16} />
                </AvatarFallback>
              </Avatar>
            )}
          </div>
        ))}
      </div>

      <div className="bg-white border-t border-gray-200 p-4 flex items-center fixed bottom-16 left-0 right-0">
        <button className="text-gray-500 p-2">
          <Paperclip size={20} />
        </button>
        <input
          type="text"
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          className="flex-1 border-0 focus:outline-none focus:ring-0 px-3"
          placeholder="Écrivez votre message..."
          onKeyPress={(e) => {
            if (e.key === 'Enter') handleSendMessage();
          }}
        />
        <button className="text-gray-500 p-2">
          <Mic size={20} />
        </button>
        <button
          className={`ml-2 p-2 rounded-full ${message.trim() ? 'bg-medifinder-primary text-white' : 'bg-gray-100 text-gray-400'}`}
          onClick={handleSendMessage}
          disabled={!message.trim()}
        >
          <Send size={18} />
        </button>
      </div>

      <NavBar />
    </div>
  );
};

export default ChatPage;
