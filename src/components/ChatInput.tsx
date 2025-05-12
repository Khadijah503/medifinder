
import { useState } from 'react';
import { Send } from 'lucide-react';
import { cn } from '@/lib/utils';

interface ChatInputProps {
  onSendMessage: (message: string) => void;
  className?: string;
  placeholder?: string;
  disabled?: boolean;
}

export function ChatInput({ 
  onSendMessage, 
  className, 
  placeholder = "Posez votre question...",
  disabled = false 
}: ChatInputProps) {
  const [message, setMessage] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (message.trim() && !disabled) {
      onSendMessage(message.trim());
      setMessage('');
    }
  };

  return (
    <form onSubmit={handleSubmit} className={cn("flex gap-2 items-end", className)}>
      <div className="flex-1 relative">
        <textarea
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder={placeholder}
          className="w-full p-3 pr-10 border border-gray-200 rounded-2xl resize-none min-h-[3rem] max-h-32"
          rows={1}
          disabled={disabled}
          onKeyDown={(e) => {
            if (e.key === 'Enter' && !e.shiftKey) {
              e.preventDefault();
              handleSubmit(e);
            }
          }}
        />
      </div>
      <button
        type="submit"
        disabled={!message.trim() || disabled}
        className={cn(
          "rounded-full p-3 transition-all",
          message.trim() && !disabled
            ? "bg-medifinder-primary text-white" 
            : "bg-gray-200 text-gray-500 cursor-not-allowed"
        )}
      >
        <Send className="h-5 w-5" />
      </button>
    </form>
  );
}
