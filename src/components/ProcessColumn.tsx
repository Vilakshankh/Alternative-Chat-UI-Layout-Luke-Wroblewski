'use client';

import { useEffect, useRef } from 'react';
import type { ProcessItem } from '@/types/chat';
import UserMessage from './UserMessage';
import ToolCall from './ToolCall';
import ModelResponse from './ModelResponse';
import ProcessSummary from './ProcessSummary';

interface ProcessColumnProps {
  processItems: ProcessItem[];
  isCollapsed: boolean;
  onToggleCollapse: () => void;
}

export default function ProcessColumn({
  processItems,
  isCollapsed,
  onToggleCollapse,
}: ProcessColumnProps) {
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current && !isCollapsed && processItems.length > 0) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [processItems, isCollapsed]);

  // Filter out user message (query is shown above columns)
  const otherItems = processItems.filter((item) => item.type !== 'user-message');

  const renderProcessItem = (item: ProcessItem, index: number) => {
    switch (item.type) {
      case 'tool-call':
        return <ToolCall key={item.id} toolCall={item.data as any} />;
      case 'model-response':
        return <ModelResponse key={item.id} response={item.data as any} animate={true} />;
      default:
        return null;
    }
  };

  return (
    <div className="h-full flex flex-col">
      <div className="flex-1 overflow-hidden">
        <div
          className={`h-full transition-all duration-300 ease-in-out ${
            isCollapsed ? 'opacity-100' : 'opacity-100'
          }`}
        >
          {isCollapsed ? (
            <div className="h-full overflow-y-auto px-6 py-4">
              <ProcessSummary processItems={processItems} onExpand={onToggleCollapse} />
            </div>
          ) : (
            <div
              ref={scrollRef}
              className="h-full overflow-y-auto px-6 py-4"
            >
              {/* Tool calls and model responses */}
              <div className="space-y-2">
                {otherItems.map((item, index) => (
                  <div
                    key={item.id}
                    className="animate-in fade-in slide-in-from-bottom-2 duration-500"
                    style={{ animationDelay: `${index * 50}ms` }}
                  >
                    {renderProcessItem(item, index)}
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

