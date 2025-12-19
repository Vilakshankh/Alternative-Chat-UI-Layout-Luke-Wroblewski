'use client';

import { useState, useEffect } from 'react';
import type { ModelResponse as ModelResponseType } from '@/types/chat';

interface ModelResponseProps {
  response: ModelResponseType;
  animate?: boolean;
}

export default function ModelResponse({ response, animate = true }: ModelResponseProps) {
  const [displayedText, setDisplayedText] = useState(animate ? '' : response.content);
  const [isTyping, setIsTyping] = useState(animate);

  useEffect(() => {
    if (!animate) {
      setDisplayedText(response.content);
      return;
    }

    setIsTyping(true);
    let currentIndex = 0;
    const typingInterval = setInterval(() => {
      if (currentIndex < response.content.length) {
        setDisplayedText(response.content.substring(0, currentIndex + 1));
        currentIndex++;
      } else {
        setIsTyping(false);
        clearInterval(typingInterval);
      }
    }, 20); // Typing speed

    return () => clearInterval(typingInterval);
  }, [response.content, animate]);

  return (
    <div className="mt-6 mb-4 animate-in fade-in slide-in-from-bottom-2 duration-500">
      <p className="text-sm leading-relaxed">
        {displayedText}
        {isTyping && (
          <span className="inline-block w-2 h-4 ml-1 bg-muted-foreground animate-pulse" />
        )}
      </p>
    </div>
  );
}

