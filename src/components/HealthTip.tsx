
import { cn } from '@/lib/utils';

interface HealthTipProps {
  title: string;
  content: string;
  icon?: React.ReactNode;
  className?: string;
}

export function HealthTip({ title, content, icon, className }: HealthTipProps) {
  return (
    <div className={cn(
      "bg-gradient-to-br from-medifinder-light to-white p-4 rounded-xl shadow-sm border border-blue-100",
      className
    )}>
      <div className="flex items-start gap-3">
        {icon && (
          <div className="flex-shrink-0 bg-medifinder-primary/10 text-medifinder-primary p-2 rounded-full">
            {icon}
          </div>
        )}
        <div>
          <h3 className="font-medium text-medifinder-dark">{title}</h3>
          <p className="text-sm text-gray-600 mt-1">{content}</p>
        </div>
      </div>
    </div>
  );
}
