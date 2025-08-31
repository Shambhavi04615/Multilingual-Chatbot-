// components/ChatInput.tsx
"use client";

import { useState } from "react";

interface ChatInputProps {
  onSend: (text: string) => void;
  placeholder?: string;
  sendLabel?: string;
}

export default function ChatInput({
  onSend,
  placeholder = "Type a message...",
  sendLabel = "Send",
}: ChatInputProps) {
  const [input, setInput] = useState("");

  const handleSend = () => {
    if (!input.trim()) return; // ignore empty messages
    onSend(input.trim());
    setInput(""); // clear input
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  return (
    <div className="flex gap-2 p-2 border-t bg-white">
      <textarea
        className="flex-1 resize-none border rounded-lg p-2 focus:outline-none focus:ring focus:ring-blue-300"
        rows={1}
        value={input}
        onChange={(e) => setInput(e.target.value)}
        onKeyDown={handleKeyDown}
        placeholder={placeholder}
      />
      <button
        className="px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 disabled:bg-gray-400"
        onClick={handleSend}
        disabled={!input.trim()}
      >
        {sendLabel}
      </button>
    </div>
  );
}
