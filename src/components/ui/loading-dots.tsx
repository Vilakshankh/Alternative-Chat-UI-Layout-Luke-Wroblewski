export default function LoadingDots() {
  return (
    <div className="flex items-center gap-1">
      <span className="w-1.5 h-1.5 bg-current rounded-full animate-bounce [animation-delay:-0.3s]"></span>
      <span className="w-1.5 h-1.5 bg-current rounded-full animate-bounce [animation-delay:-0.15s]"></span>
      <span className="w-1.5 h-1.5 bg-current rounded-full animate-bounce"></span>
    </div>
  );
}

