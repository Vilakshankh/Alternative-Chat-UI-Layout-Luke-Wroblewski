import type {
  UserMessage,
  ThinkingTrace,
  ToolCall,
  ModelResponse,
  Result,
  ProcessItem,
  ResultColumnItem,
  ChatState,
} from '@/types/chat';

function generateId(): string {
  return Math.random().toString(36).substring(2, 15);
}

export function generateDummyConversation(): ChatState {
  const now = new Date();
  const processItems: ProcessItem[] = [];
  const resultItems: ResultColumnItem[] = [];

  // User message
  const userMessage: UserMessage = {
    id: generateId(),
    content: 'Create a React component that displays a list of users with their avatars and email addresses',
    timestamp: new Date(now.getTime()),
  };
  processItems.push({
    id: generateId(),
    type: 'user-message',
    data: userMessage,
    timestamp: userMessage.timestamp,
  });

  // Tool call 1: Search for user data
  const toolCall1: ToolCall = {
    id: generateId(),
    name: 'search_user_data',
    status: 'complete',
    timestamp: new Date(now.getTime() + 1000),
    result: 'Found user data API endpoint',
  };
  processItems.push({
    id: generateId(),
    type: 'tool-call',
    data: toolCall1,
    timestamp: toolCall1.timestamp,
  });

  // Thinking trace 1 (for right column, associated with toolCall1)
  const thinking1: ThinkingTrace = {
    id: generateId(),
    content: 'I need to create a React component for displaying user information. This will require fetching user data, formatting it properly, and creating a clean UI with avatars.',
    timestamp: new Date(now.getTime() + 500),
    toolCallId: toolCall1.id,
  };

  // Result 1 (replaces thinking1)
  const result1: Result = {
    id: generateId(),
    content: JSON.stringify({
      endpoint: '/api/users',
      method: 'GET',
      returns: 'Array of user objects',
    }, null, 2),
    type: 'code',
    timestamp: new Date(now.getTime() + 1200),
    toolCallId: toolCall1.id,
    thinkingTraceId: thinking1.id,
  };

  // Tool call 2: Generate component code
  const toolCall2: ToolCall = {
    id: generateId(),
    name: 'generate_component_code',
    status: 'complete',
    timestamp: new Date(now.getTime() + 2500),
    result: 'Component code generated',
  };
  processItems.push({
    id: generateId(),
    type: 'tool-call',
    data: toolCall2,
    timestamp: toolCall2.timestamp,
  });

  // Thinking trace 2 (for right column, associated with toolCall2)
  const thinking2: ThinkingTrace = {
    id: generateId(),
    content: 'I should create a component that uses TypeScript, includes proper types, and uses Tailwind CSS for styling. The component should handle loading and error states.',
    timestamp: new Date(now.getTime() + 2000),
    toolCallId: toolCall2.id,
  };

  // Result 2: Component code (replaces thinking2)
  const result2: Result = {
    id: generateId(),
    content: `import React from 'react';

interface User {
  id: string;
  name: string;
  email: string;
  avatar: string;
}

interface UserListProps {
  users: User[];
}

export const UserList: React.FC<UserListProps> = ({ users }) => {
  return (
    <div className="space-y-4">
      {users.map((user) => (
        <div key={user.id} className="flex items-center gap-4 p-4 bg-white rounded-lg shadow">
          <img
            src={user.avatar}
            alt={user.name}
            className="w-12 h-12 rounded-full"
          />
          <div>
            <h3 className="font-semibold">{user.name}</h3>
            <p className="text-gray-600">{user.email}</p>
          </div>
        </div>
      ))}
    </div>
  );
};`,
    type: 'code',
    timestamp: new Date(now.getTime() + 2700),
    toolCallId: toolCall2.id,
    thinkingTraceId: thinking2.id,
  };

  // Tool call 3: Add error handling
  const toolCall3: ToolCall = {
    id: generateId(),
    name: 'add_error_handling',
    status: 'complete',
    timestamp: new Date(now.getTime() + 3200),
    result: 'Error handling added',
  };
  processItems.push({
    id: generateId(),
    type: 'tool-call',
    data: toolCall3,
    timestamp: toolCall3.timestamp,
  });

  // Thinking trace 3 (for right column, associated with toolCall3)
  const thinking3: ThinkingTrace = {
    id: generateId(),
    content: 'Adding error handling and loading states to make the component more robust and user-friendly.',
    timestamp: new Date(now.getTime() + 3000),
    toolCallId: toolCall3.id,
  };

  // Result 3: Enhanced component (replaces thinking3)
  const result3: Result = {
    id: generateId(),
    content: `// Enhanced component with error handling and loading states
import React, { useState, useEffect } from 'react';

interface User {
  id: string;
  name: string;
  email: string;
  avatar: string;
}

export const UserList: React.FC = () => {
  const [users, setUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    fetch('/api/users')
      .then((res) => res.json())
      .then((data) => {
        setUsers(data);
        setLoading(false);
      })
      .catch((err) => {
        setError(err.message);
        setLoading(false);
      });
  }, []);

  if (loading) return <div>Loading...</div>;
  if (error) return <div>Error: {error}</div>;

  return (
    <div className="space-y-4">
      {users.map((user) => (
        <div key={user.id} className="flex items-center gap-4 p-4 bg-white rounded-lg shadow">
          <img src={user.avatar} alt={user.name} className="w-12 h-12 rounded-full" />
          <div>
            <h3 className="font-semibold">{user.name}</h3>
            <p className="text-gray-600">{user.email}</p>
          </div>
        </div>
      ))}
    </div>
  );
};`,
    type: 'code',
    timestamp: new Date(now.getTime() + 3500),
    toolCallId: toolCall3.id,
    thinkingTraceId: thinking3.id,
  };

  // Model response (final output in left column)
  const modelResponse: ModelResponse = {
    id: generateId(),
    content: 'I\'ve created a complete React component with TypeScript types, error handling, and loading states. The component fetches user data and displays it with avatars and email addresses.',
    timestamp: new Date(now.getTime() + 4200),
  };
  processItems.push({
    id: generateId(),
    type: 'model-response',
    data: modelResponse,
    timestamp: modelResponse.timestamp,
  });

  // Build resultItems array - these will be shown in right column
  // Initially as thinking traces, then transform to results
  // Note: ChatInterface will transform these, so we start with thinking traces
  resultItems.push(
    {
      id: thinking1.id,
      type: 'thinking-trace',
      data: thinking1,
      timestamp: thinking1.timestamp,
    },
    {
      id: thinking2.id,
      type: 'thinking-trace',
      data: thinking2,
      timestamp: thinking2.timestamp,
    },
    {
      id: thinking3.id,
      type: 'thinking-trace',
      data: thinking3,
      timestamp: thinking3.timestamp,
    }
  );

  // Store results separately for ChatInterface to use during transformation
  // These are not in resultItems initially, but will replace thinking traces
  const allResults = [result1, result2, result3];

  return {
    processItems,
    resultItems,
    isComplete: true,
    isCollapsed: false,
    // Include results for transformation (ChatInterface will use these)
    _results: allResults, // Internal use only
  } as ChatState & { _results: Result[] };
}

// Helper function to get thinking traces and results for a tool call
export function getThinkingTraceForTool(toolCallId: string, thinkingTraces: ThinkingTrace[]): ThinkingTrace | undefined {
  return thinkingTraces.find((trace) => trace.toolCallId === toolCallId);
}

export function getResultForTool(toolCallId: string, results: Result[]): Result | undefined {
  return results.find((result) => result.toolCallId === toolCallId);
}

