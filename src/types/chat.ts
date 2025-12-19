export type ToolCallStatus = 'pending' | 'executing' | 'complete' | 'error';

export interface UserMessage {
  id: string;
  content: string;
  timestamp: Date;
}

export interface ThinkingTrace {
  id: string;
  content: string;
  timestamp: Date;
  toolCallId: string; // Associates thinking trace with a specific tool call
}

export interface ToolCall {
  id: string;
  name: string;
  status: ToolCallStatus;
  timestamp: Date;
  result?: string;
}

export interface ModelResponse {
  id: string;
  content: string;
  timestamp: Date;
}

export interface Result {
  id: string;
  content: string;
  type: 'code' | 'text' | 'table' | 'data';
  timestamp: Date;
  toolCallId: string; // Associates result with a specific tool call
  thinkingTraceId?: string; // Maps to the thinking trace this result replaces
}

export interface ProcessItem {
  id: string;
  type: 'user-message' | 'tool-call' | 'model-response'; // Removed thinking-trace from process items
  data: UserMessage | ToolCall | ModelResponse;
  timestamp: Date;
}

// Right column can show either thinking traces (loading) or results (complete)
export type ResultItem = ThinkingTrace | Result;

export interface ResultColumnItem {
  id: string;
  type: 'thinking-trace' | 'result';
  data: ThinkingTrace | Result;
  timestamp: Date;
}

export interface ChatState {
  processItems: ProcessItem[];
  resultItems: ResultColumnItem[]; // Right column items (thinking traces or results)
  isComplete: boolean;
  isCollapsed: boolean;
}

