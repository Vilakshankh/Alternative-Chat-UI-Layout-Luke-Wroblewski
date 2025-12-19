import type { UserMessage as UserMessageType } from '@/types/chat';
import { Card, CardContent } from '@/components/ui/card';
import { User } from 'lucide-react';

interface UserMessageProps {
  message: UserMessageType;
}

export default function UserMessage({ message }: UserMessageProps) {
  return (
    <div className="flex items-start gap-2 mb-4 animate-in fade-in slide-in-from-bottom-2 duration-500">
      <div className="flex-shrink-0 mt-1">
        <User className="w-4 h-4 text-muted-foreground" />
      </div>
      <Card className="flex-1">
        <CardContent className="p-3">
          <p className="text-sm">{message.content}</p>
        </CardContent>
      </Card>
    </div>
  );
}

