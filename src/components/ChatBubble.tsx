
import React, { useState } from 'react';
import { MessageCircle, X, Send, Mic } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";

const ChatBubble = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<{text: string; isUser: boolean}[]>([
    { text: "Bonjour ! Je suis MediBot, votre assistant santé. Comment puis-je vous aider aujourd'hui ?", isUser: false }
  ]);
  const [newMessage, setNewMessage] = useState('');

  const toggleChat = () => {
    setIsOpen(!isOpen);
  };

  const handleSendMessage = () => {
    if (newMessage.trim() === '') return;
    
    // Add user message
    setMessages([...messages, { text: newMessage, isUser: true }]);
    setNewMessage('');
    
    // Simulate bot response after a short delay
    setTimeout(() => {
      const responseOptions = [
        "Je vais chercher cette information pour vous.",
        "Voulez-vous que je vous montre les pharmacies à proximité qui ont ce médicament ?",
        "Je peux vous aider à comprendre la posologie de ce médicament.",
        "Avez-vous besoin d'aide pour trouver un pharmacien disponible ?",
        "Je vous recommande de consulter un professionnel de santé pour cette question."
      ];
      
      const randomResponse = responseOptions[Math.floor(Math.random() * responseOptions.length)];
      setMessages(prev => [...prev, { text: randomResponse, isUser: false }]);
    }, 1000);
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      handleSendMessage();
    }
  };

  return (
    <>
      {/* Fixed chat bubble button */}
      {!isOpen && (
        <button
          onClick={toggleChat}
          className="fixed bottom-24 right-4 w-14 h-14 rounded-full bg-medifinder-primary text-white flex items-center justify-center shadow-lg hover:bg-medifinder-dark transition-colors z-50 animate-pulse-slow"
        >
          <MessageCircle size={24} />
        </button>
      )}

      {/* Chat window */}
      {isOpen && (
        <div className="fixed inset-0 bg-black/50 flex items-end justify-center z-50 animate-fade-in">
          <div className="bg-white w-full max-w-md rounded-t-xl overflow-hidden shadow-xl animate-slide-in-bottom max-h-[80vh] flex flex-col">
            {/* Chat header */}
            <div className="bg-medifinder-primary text-white p-4 flex justify-between items-center">
              <div className="flex items-center">
                <Avatar className="h-8 w-8 mr-3 border-2 border-white">
                  <AvatarImage src="/lovable-uploads/0f312d3e-58aa-4207-b391-78d869487c0b.png" alt="MediBot" />
                  <AvatarFallback className="bg-medifinder-light text-medifinder-primary">MB</AvatarFallback>
                </Avatar>
                <div>
                  <h3 className="font-semibold">Assistant MediBot</h3>
                  <p className="text-xs opacity-90">Répond habituellement en quelques minutes</p>
                </div>
              </div>
              <Button 
                variant="ghost" 
                size="icon" 
                onClick={toggleChat}
                className="text-white hover:bg-medifinder-dark rounded-full h-8 w-8"
              >
                <X size={20} />
              </Button>
            </div>
            
            {/* Messages area */}
            <div className="flex-1 overflow-y-auto p-4 space-y-4 max-h-[50vh]">
              {messages.map((message, index) => (
                <div 
                  key={index} 
                  className={`flex ${message.isUser ? 'justify-end' : 'justify-start'}`}
                >
                  <div 
                    className={`max-w-[80%] rounded-xl p-3 ${
                      message.isUser 
                        ? 'bg-medifinder-primary text-white rounded-tr-none' 
                        : 'bg-gray-100 text-gray-800 rounded-tl-none'
                    }`}
                  >
                    {message.text}
                  </div>
                </div>
              ))}
            </div>
            
            {/* Input area */}
            <div className="border-t p-3 flex items-center gap-2">
              <Button 
                variant="ghost" 
                size="icon" 
                className="text-medifinder-primary hover:bg-medifinder-light rounded-full"
              >
                <Mic size={20} />
              </Button>
              
              <input
                type="text"
                value={newMessage}
                onChange={(e) => setNewMessage(e.target.value)}
                onKeyPress={handleKeyPress}
                placeholder="Tapez votre question ici..."
                className="flex-1 border rounded-full px-4 py-2 focus:outline-none focus:ring-2 focus:ring-medifinder-primary"
              />
              
              <Button 
                onClick={handleSendMessage}
                disabled={newMessage.trim() === ''}
                className="bg-medifinder-primary hover:bg-medifinder-dark rounded-full h-10 w-10 p-0"
              >
                <Send size={18} />
              </Button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default ChatBubble;
