'use client';

import { useState, useEffect, useCallback } from 'react';
import type { ChatState, ProcessItem, ResultColumnItem, ThinkingTrace, Result } from '@/types/chat';
import { generateDummyConversation } from '@/lib/dummyData';
import ProcessColumn from './ProcessColumn';
import ResultsColumn from './ResultsColumn';
import MessageInput from './MessageInput';

export default function ChatInterface() {
  const [chatState, setChatState] = useState<ChatState>({
    processItems: [],
    resultItems: [],
    isComplete: false,
    isCollapsed: false,
  });

  const [isSimulating, setIsSimulating] = useState(false);

  const simulateConversation = useCallback((userMessage: string) => {
    setIsSimulating(true);
    const dummyData = generateDummyConversation();
    
    // Replace the first user message with the actual user input
    const firstUserMessage = dummyData.processItems.find(
      (item) => item.type === 'user-message'
    );
    if (firstUserMessage) {
      (firstUserMessage.data as any).content = userMessage;
    }

    // Extract thinking traces and results from dummy data
    const thinkingTraces = dummyData.resultItems
      .filter((item) => item.type === 'thinking-trace')
      .map((item) => item.data as ThinkingTrace);
    // Get results from the internal _results property
    const results = (dummyData as any)._results || [];

    // Reset state
    setChatState({
      processItems: [],
      resultItems: [],
      isComplete: false,
      isCollapsed: false,
    });

    // Simulate progressive addition of items
    let processItemIndex = 0;
    const toolCalls: { toolCallId: string; thinkingTrace: ThinkingTrace; result: Result }[] = [];

    // Build tool call mapping
    dummyData.processItems.forEach((item) => {
      if (item.type === 'tool-call') {
        const toolCall = item.data as any;
        const thinkingTrace = thinkingTraces.find((t) => t.toolCallId === toolCall.id);
        const result = results.find((r: Result) => r.toolCallId === toolCall.id);
        if (thinkingTrace && result) {
          toolCalls.push({ toolCallId: toolCall.id, thinkingTrace, result });
        }
      }
    });

    let toolCallIndex = 0;

    const addNextProcessItem = () => {
      if (processItemIndex < dummyData.processItems.length) {
        const item = dummyData.processItems[processItemIndex];
        setChatState((prev) => ({
          ...prev,
          processItems: [...prev.processItems, item],
        }));
        processItemIndex++;

        // If this is a tool call, show thinking trace in right column, then transform to result
        if (item.type === 'tool-call' && toolCallIndex < toolCalls.length) {
          const { thinkingTrace, result } = toolCalls[toolCallIndex];
          
          // Add thinking trace to right column immediately
          setChatState((prev) => ({
            ...prev,
            resultItems: [
              ...prev.resultItems,
              {
                id: thinkingTrace.id,
                type: 'thinking-trace',
                data: thinkingTrace,
                timestamp: thinkingTrace.timestamp,
              },
            ],
          }));

          // Transform thinking trace to result after delay
          setTimeout(() => {
            setChatState((prev) => ({
              ...prev,
              resultItems: prev.resultItems.map((resultItem) =>
                resultItem.id === thinkingTrace.id
                  ? {
                      id: result.id,
                      type: 'result',
                      data: result,
                      timestamp: result.timestamp,
                    }
                  : resultItem
              ),
            }));
          }, 1500);

          toolCallIndex++;
        }

        // Schedule next item
        const delay = item.type === 'tool-call' ? 2000 : item.type === 'model-response' ? 1200 : 500;
        setTimeout(addNextProcessItem, delay);
      } else {
        // All process items added, mark as complete
        setChatState((prev) => ({
          ...prev,
          isComplete: true,
        }));

        // Auto-collapse after 3 seconds
        setTimeout(() => {
          setChatState((prev) => ({
            ...prev,
            isCollapsed: true,
          }));
          setIsSimulating(false);
        }, 3000);
      }
    };

    // Start simulation after a short delay
    setTimeout(addNextProcessItem, 300);
  }, []);

  const handleSendMessage = (message: string) => {
    if (isSimulating) return;
    simulateConversation(message);
  };

  const handleToggleCollapse = () => {
    setChatState((prev) => ({
      ...prev,
      isCollapsed: !prev.isCollapsed,
    }));
  };

  // Initialize with a dummy conversation on mount
  useEffect(() => {
    simulateConversation('Create a React component that displays a list of users with their avatars and email addresses');
  }, []);

  // Get user query (first user message)
  const userQuery = chatState.processItems.find((item) => item.type === 'user-message');

  return (
    <div className="h-screen flex flex-col">
      {/* Query above both columns */}
      {userQuery && (
        <div className="flex-shrink-0 px-6 py-6">
          <h1 className="text-3xl font-semibold leading-tight">
            {userQuery.type === 'user-message' && (userQuery.data as any).content}
          </h1>
        </div>
      )}
      <div className="flex-1 flex overflow-hidden">
        <div className="w-1/2">
          <ProcessColumn
            processItems={chatState.processItems}
            isCollapsed={chatState.isCollapsed}
            onToggleCollapse={handleToggleCollapse}
          />
        </div>
        <div className="w-1/2">
          <ResultsColumn resultItems={chatState.resultItems} />
        </div>
      </div>
      <div className="flex-shrink-0 px-6 py-4">
        <MessageInput onSend={handleSendMessage} />
      </div>
    </div>
  );
}

