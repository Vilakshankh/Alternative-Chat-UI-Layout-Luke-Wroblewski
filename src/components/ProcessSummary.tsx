import type { ProcessItem } from '@/types/chat';
import { Card, CardContent } from '@/components/ui/card';
import { ChevronDown } from 'lucide-react';

interface ProcessSummaryProps {
  processItems: ProcessItem[];
  onExpand: () => void;
}

export default function ProcessSummary({ processItems, onExpand }: ProcessSummaryProps) {
  const userMessages = processItems.filter((item) => item.type === 'user-message').length;
  const toolCalls = processItems.filter((item) => item.type === 'tool-call').length;

  return (
    <Card
      className="cursor-pointer hover:bg-accent transition-all duration-300"
      onClick={onExpand}
    >
      <CardContent className="p-4">
        <div className="flex items-center justify-between">
          <div className="flex-1">
            <h3 className="text-sm font-medium mb-1">
              Process Summary
            </h3>
            <p className="text-xs text-muted-foreground">
              {userMessages} message{userMessages !== 1 ? 's' : ''} • {toolCalls} tool call{toolCalls !== 1 ? 's' : ''}
            </p>
          </div>
          <ChevronDown className="w-5 h-5 text-muted-foreground" />
        </div>
      </CardContent>
    </Card>
  );
}

