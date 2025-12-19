import type { Result } from '@/types/chat';
import { Card, CardContent, CardHeader } from '@/components/ui/card';

interface ResultOutputProps {
  result: Result;
}

export default function ResultOutput({ result }: ResultOutputProps) {
  const renderContent = () => {
    switch (result.type) {
      case 'code':
        return (
          <pre className="p-4 overflow-x-auto text-sm">
            <code>{result.content}</code>
          </pre>
        );
      case 'table':
        return (
          <div className="overflow-x-auto">
            <table className="min-w-full border-collapse">
              <tbody>{result.content}</tbody>
            </table>
          </div>
        );
      case 'data':
        return (
          <pre className="text-sm whitespace-pre-wrap">
            {result.content}
          </pre>
        );
      default:
        return (
          <p className="text-sm whitespace-pre-wrap">
            {result.content}
          </p>
        );
    }
  };

  return (
    <div className="mb-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <Card>
        <CardHeader className="pb-2">
          <span className="text-xs text-muted-foreground uppercase tracking-wide">
            {result.type}
          </span>
        </CardHeader>
        <CardContent>
          {renderContent()}
        </CardContent>
      </Card>
    </div>
  );
}

