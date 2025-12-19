import type { ThinkingTrace as ThinkingTraceType } from '@/types/chat';
import { Sparkles } from 'lucide-react';

interface ThinkingTraceProps {
  trace: ThinkingTraceType;
}

export default function ThinkingTrace({ trace }: ThinkingTraceProps) {
  // Simulate multiple lines of thinking
  const lines = trace.content.split('.').filter(Boolean);

  return (
    <div className="flex items-start gap-2 mb-4 animate-in fade-in slide-in-from-bottom-2 duration-500">
      <div className="flex-shrink-0 mt-1">
        <Sparkles className="w-4 h-4 text-muted-foreground" />
      </div>
      <div className="flex-1">
        <div className="space-y-2">
          {lines.map((line, index) => (
            <div
              key={index}
              className="h-3 bg-muted rounded mb-2 animate-pulse"
              style={{
                width: `${Math.min(100, 60 + Math.random() * 40)}%`,
                animationDelay: `${index * 100}ms`,
              }}
            />
          ))}
        </div>
      </div>
    </div>
  );
}

