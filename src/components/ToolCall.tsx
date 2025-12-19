import type { ToolCall as ToolCallType } from '@/types/chat';
import { Check } from 'lucide-react';
import LoadingDots from './ui/loading-dots';

interface ToolCallProps {
  toolCall: ToolCallType;
}

export default function ToolCall({ toolCall }: ToolCallProps) {
  const isComplete = toolCall.status === 'complete';
  const isLoading = toolCall.status === 'pending' || toolCall.status === 'executing';

  return (
    <div className="flex items-center gap-2 mb-2 animate-in fade-in slide-in-from-bottom-2 duration-500">
      <div className="flex-shrink-0 w-4 h-4 flex items-center justify-center text-muted-foreground">
        {isComplete ? (
          <Check className="w-4 h-4 text-green-600 dark:text-green-400" />
        ) : isLoading ? (
          <LoadingDots />
        ) : null}
      </div>
      <span className="text-xs text-muted-foreground">
        {toolCall.name}
      </span>
    </div>
  );
}

