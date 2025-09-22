"use client";

import { useState } from "react";

export default function AssistantPage() {
  const [messages, setMessages] = useState<{ role: "user" | "assistant"; content: string }[]>([
    { role: "assistant", content: "Hi! I am your AI cybersecurity assistant." },
  ]);
  const [input, setInput] = useState("");

  return (
    <div className="grid gap-4">
      <div className="panel p-4 h-[520px] grid grid-rows-[1fr_auto]">
        <div className="space-y-3 overflow-y-auto pr-2">
          {messages.map((m, i) => (
            <div key={i} className={m.role === "user" ? "text-right" : "text-left"}>
              <span className="inline-block px-3 py-2 rounded-lg bg-[var(--panel-2)]">{m.content}</span>
            </div>
          ))}
        </div>
        <form
          className="mt-3 flex gap-2"
          onSubmit={(e) => {
            e.preventDefault();
            if (!input.trim()) return;
            setMessages((s) => [...s, { role: "user", content: input }]);
            setInput("");
          }}
        >
          <input className="flex-1 px-3 py-2 rounded-lg bg-[var(--panel-2)] border border-[var(--border)] focus:outline-none focus:ring-2 focus:ring-[var(--accent)]" placeholder="Ask about labs, tools, or sessions…" value={input} onChange={(e) => setInput(e.target.value)} />
          <button className="px-4 rounded-lg bg-[var(--accent)] text-black font-medium">Send</button>
        </form>
      </div>
    </div>
  );
}


