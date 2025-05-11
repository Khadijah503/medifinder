
import React, { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { X, Send } from "lucide-react";

interface ChatBotProps {
  onClose: () => void;
}

interface ChatMessage {
  id: string;
  text: string;
  sender: "user" | "bot";
  timestamp: Date;
}

const INITIAL_MESSAGES: ChatMessage[] = [
  {
    id: "1",
    text: "Bonjour ! Je suis l'assistant MediFinder. Comment puis-je vous aider aujourd'hui ?",
    sender: "bot",
    timestamp: new Date()
  }
];

const ChatBot: React.FC<ChatBotProps> = ({ onClose }) => {
  const [messages, setMessages] = useState<ChatMessage[]>(INITIAL_MESSAGES);
  const [newMessage, setNewMessage] = useState("");
  const messagesEndRef = React.useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  React.useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSendMessage = () => {
    if (!newMessage.trim()) return;

    // Add user message
    const userMessage: ChatMessage = {
      id: Date.now().toString(),
      text: newMessage,
      sender: "user",
      timestamp: new Date()
    };

    setMessages((prev) => [...prev, userMessage]);
    setNewMessage("");

    // Simulate bot response after a short delay
    setTimeout(() => {
      let botResponse = "";

      // Simple pattern matching for demonstration
      const lowerCaseMessage = newMessage.toLowerCase();
      
      if (lowerCaseMessage.includes("bonjour") || lowerCaseMessage.includes("salut")) {
        botResponse = "Bonjour ! Comment puis-je vous aider avec MediFinder aujourd'hui ?";
      } else if (lowerCaseMessage.includes("médicament") || lowerCaseMessage.includes("pharmacie")) {
        botResponse = "Vous pouvez trouver des médicaments en utilisant la barre de recherche en haut de l'application ou en visitant la section Médicaments. Vous pouvez également scanner une ordonnance.";
      } else if (lowerCaseMessage.includes("traditionnel") || lowerCaseMessage.includes("remède") || lowerCaseMessage.includes("naturel")) {
        botResponse = "Notre section de médecine traditionnelle contient de nombreux remèdes naturels comme le Neverdie, le miel ou diverses tisanes. Consultez cette section pour plus de détails.";
      } else if (lowerCaseMessage.includes("livraison")) {
        botResponse = "Après avoir trouvé votre médicament, vous pouvez demander la livraison à domicile en sélectionnant cette option lors de la confirmation de commande.";
      } else if (lowerCaseMessage.includes("paiement") || lowerCaseMessage.includes("prix")) {
        botResponse = "Nous acceptons les paiements par Wave, Orange Money et paiement à la livraison. Les prix sont affichés en FCFA sur la page de chaque médicament.";
      } else {
        botResponse = "Je ne suis pas sûr de comprendre votre demande. Pouvez-vous reformuler ou demander des informations sur nos services de recherche de médicaments ou de remèdes traditionnels ?";
      }

      const botMessage: ChatMessage = {
        id: (Date.now() + 1).toString(),
        text: botResponse,
        sender: "bot",
        timestamp: new Date()
      };

      setMessages((prev) => [...prev, botMessage]);
    }, 1000);
  };

  return (
    <>
      {/* Header */}
      <div className="bg-medifinder-primary text-white p-2 flex justify-between items-center">
        <h3 className="font-medium">Assistant MediFinder</h3>
        <Button variant="ghost" size="icon" onClick={onClose} className="h-8 w-8 text-white hover:bg-medifinder-accent">
          <X className="h-4 w-4" />
        </Button>
      </div>

      {/* Messages area */}
      <div className="flex-1 p-3 overflow-y-auto">
        {messages.map((message) => (
          <div
            key={message.id}
            className={`mb-2 max-w-[80%] ${
              message.sender === "user" ? "ml-auto" : "mr-auto"
            }`}
          >
            <div
              className={`p-2 rounded-lg ${
                message.sender === "user"
                  ? "bg-medifinder-primary text-white"
                  : "bg-gray-100"
              }`}
            >
              {message.text}
            </div>
            <div
              className={`text-xs text-gray-500 mt-1 ${
                message.sender === "user" ? "text-right" : "text-left"
              }`}
            >
              {message.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
            </div>
          </div>
        ))}
        <div ref={messagesEndRef} />
      </div>

      {/* Input area */}
      <div className="border-t p-2 flex">
        <Input
          value={newMessage}
          onChange={(e) => setNewMessage(e.target.value)}
          placeholder="Tapez votre message..."
          className="flex-1 mr-2"
          onKeyPress={(e) => {
            if (e.key === "Enter") {
              handleSendMessage();
            }
          }}
        />
        <Button onClick={handleSendMessage} className="bg-medifinder-primary hover:bg-medifinder-accent">
          <Send className="h-4 w-4" />
        </Button>
      </div>
    </>
  );
};

export default ChatBot;
