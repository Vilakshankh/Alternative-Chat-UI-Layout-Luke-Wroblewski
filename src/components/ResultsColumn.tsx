'use client';

import { useEffect, useRef } from 'react';
import type { ResultColumnItem } from '@/types/chat';
import ThinkingTrace from './ThinkingTrace';
import ResultOutput from './ResultOutput';

interface ResultsColumnProps {
  resultItems: ResultColumnItem[];
}

export default function ResultsColumn({ resultItems }: ResultsColumnProps) {
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current && resultItems.length > 0) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [resultItems]);

  return (
    <div className="h-full flex flex-col">
      <div
        ref={scrollRef}
        className="flex-1 overflow-y-auto px-6 py-4 space-y-4"
      >
        {resultItems.length === 0 ? (
          <div className="flex items-center justify-center h-full text-muted-foreground">
            <p className="text-sm">No results yet</p>
          </div>
        ) : (
          resultItems.map((item, index) => {
            if (item.type === 'thinking-trace') {
              return (
                <div
                  key={item.id}
                  className="transition-all duration-500 ease-in-out animate-in fade-in slide-in-from-bottom-2"
                  style={{ animationDelay: `${index * 100}ms` }}
                >
                  <ThinkingTrace trace={item.data as any} />
                </div>
              );
            } else {
              return (
                <div
                  key={item.id}
                  className="transition-all duration-700 ease-in-out animate-in fade-in slide-in-from-bottom-4"
                  style={{ animationDelay: '0ms' }}
                >
                  <ResultOutput result={item.data as any} />
                </div>
              );
            }
          })
        )}
      </div>
    </div>
  );
}

