"use client";

import { useState, useEffect, useRef } from "react";
import Message from "./Message";

type ChatMessage = {
  role: "user" | "assistant";
  text: string;
};

export default function ChatBox() {
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);

  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      role: "assistant",
      text: "Hello 👋 How can I help you with your refund today?",
    },
  ]);

  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({
      behavior: "smooth",
    });
  }, [messages, loading]);

  async function sendMessage() {
    if (!input.trim() || loading) return;

    const question = input.trim();

    setMessages((prev) => [
      ...prev,
      {
        role: "user",
        text: question,
      },
    ]);

    setInput("");
    setLoading(true);

    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          message: question,
        }),
      });

      const data = await res.json();

      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          text: data.reply,
        },
      ]);
    } catch {
      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          text: "❌ Something went wrong. Please try again.",
        },
      ]);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="mx-auto flex h-[650px] w-full max-w-3xl flex-col overflow-hidden rounded-2xl border bg-white shadow-xl">
      <div className="border-b bg-white p-5">
        <h2 className="text-2xl font-bold text-gray-900">
          Globalco AI Refund Assistant
        </h2>

        <p className="mt-1 text-sm text-gray-500">
          Ask anything about your refund request.
        </p>
      </div>

      <div className="flex-1 space-y-4 overflow-y-auto bg-gray-50 p-5">
        {messages.map((message, index) => (
          <Message
            key={index}
            role={message.role}
            text={message.text}
          />
        ))}

        {loading && (
          <Message
            role="assistant"
            text="🤖 Thinking..."
          />
        )}

        <div ref={messagesEndRef} />
      </div>

      <div className="flex gap-3 border-t bg-white p-4">
        <input
          type="text"
          className="flex-1 rounded-lg border border-gray-300 px-4 py-3 text-black placeholder:text-gray-400 outline-none focus:border-black"
          placeholder="Type your question..."
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter") {
              sendMessage();
            }
          }}
        />

        <button
          onClick={sendMessage}
          disabled={loading}
          className="rounded-lg bg-black px-6 py-3 font-medium text-white transition hover:bg-gray-800 disabled:cursor-not-allowed disabled:bg-gray-400"
        >
          {loading ? "Sending..." : "Send"}
        </button>
      </div>
    </div>
  );
}