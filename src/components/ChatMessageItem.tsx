
import { cn } from '@/lib/utils';

interface ChatMessageProps {
  message: string;
  isUser: boolean;
  timestamp: string;
  avatar?: string;
  className?: string;
}

export function ChatMessageItem({ message, isUser, timestamp, avatar, className }: ChatMessageProps) {
  return (
    <div className={cn(
      "flex gap-2 max-w-full",
      isUser ? "flex-row-reverse" : "flex-row",
      className
    )}>
      <div className={cn(
        "w-8 h-8 rounded-full overflow-hidden flex-shrink-0",
        isUser ? "bg-medifinder-primary" : "bg-medifinder-secondary"
      )}>
        {avatar ? (
          <img src={avatar} alt="Avatar" className="w-full h-full object-cover" />
        ) : (
          <div className="w-full h-full flex items-center justify-center text-white font-medium">
            {isUser ? "V" : "P"}
          </div>
        )}
      </div>
      <div className={cn(
        "flex flex-col max-w-[75%]",
        isUser ? "items-end" : "items-start"
      )}>
        <div className={cn(
          "px-4 py-2 rounded-2xl",
          isUser 
            ? "bg-medifinder-primary text-white rounded-tr-none" 
            : "bg-gray-100 text-gray-800 rounded-tl-none"
        )}>
          <p className="text-sm">{message}</p>
        </div>
        <span className="text-xs text-gray-500 mt-1 px-1">{timestamp}</span>
      </div>
    </div>
  );
}
