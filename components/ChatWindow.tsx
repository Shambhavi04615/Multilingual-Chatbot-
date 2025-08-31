// components/ChatWindow.tsx
"use client";
import { useState, useRef, useEffect } from "react";
import MessageList from "./MessageList";
import LanguageSelector from "./LanguageSelector";
import { uiStrings, UiLang } from "@/lib/i18n";
import { Message } from "@/lib/types";

export default function ChatWindow({
  uiLang,
  setUiLang,
}: {
  uiLang: UiLang;
  setUiLang: (lang: UiLang) => void;
}) {
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const endRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const sendMessage = async () => {
    if (!input.trim()) return;

    const userMessage: Message = { id: Date.now(), text: input, sender: "user" };
    setMessages((prev) => [...prev, userMessage]);
    setInput("");
    setLoading(true);

    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: input }),
      });

      if (!res.ok) throw new Error("Failed to fetch response from backend");

      const { reply } = await res.json();
      const botMessage: Message = { id: Date.now() + 1, text: reply, sender: "bot" };

      setMessages((prev) => [...prev, botMessage]);
    } catch (error) {
      console.error("Chat error:", error);
      setMessages((prev) => [
        ...prev,
        { id: Date.now() + 2, text: "⚠️ Error getting response from bot", sender: "bot" },
      ]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      className="flex-1 bg-white rounded-3xl shadow-xl border-2 border-gray-300 flex flex-col justify-between p-8 ml-6"
      style={{ minWidth: "500px", maxWidth: "750px", minHeight: "650px", maxHeight: "700px" }}
    >
      <div className="flex justify-between items-center mb-4">
        <h2 className="font-bold text-2xl">{uiStrings[uiLang].title}</h2>
        <LanguageSelector value={uiLang} onChange={setUiLang} />
      </div>

      <div className="flex-1 overflow-y-auto mb-4 p-4 bg-gray-50 rounded-2xl">
        <MessageList messages={messages} />
        <div ref={endRef} />
      </div>

      <div className="flex items-center gap-4">
        <input
          type="text"
          className="flex-1 border rounded-2xl p-3 focus:outline-none bg-white"
          placeholder={uiStrings[uiLang].placeholder}
          value={input}
          onChange={(e) => setInput(e.target.value)}
          disabled={loading}
          onKeyDown={(e) => {
            if (e.key === "Enter") sendMessage();
          }}
        />
        <button
          onClick={sendMessage}
          className="w-[80px] h-[48px] bg-[#C4FF4D] text-black rounded-2xl text-lg font-semibold hover:bg-[#a7e640] disabled:bg-gray-400 transition-all flex items-center justify-center"
          disabled={loading}
        >
          {loading ? "..." : uiStrings[uiLang].send}
        </button>
      </div>
    </div>
  );
}
