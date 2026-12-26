import { useState } from "react";
import { Bot, Send, X, MessageCircle, Sparkles } from "lucide-react";

const API = import.meta.env.VITE_API_URL || "http://localhost:5000";

export default function Chatbot() {
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState("");
  const [busy, setBusy] = useState(false);
  const [messages, setMessages] = useState([
    { from: "bot", text: "Hi! I'm Ajay's portfolio assistant. Ask me about his skills, projects, or education." }
  ]);

  async function sendMessage(event) {
    event.preventDefault();
    const message = input.trim();
    if (!message || busy) return;
    setMessages((old) => [...old, { from: "user", text: message }]);
    setInput("");
    setBusy(true);
    try {
      const response = await fetch(`${API}/api/ai/chat`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message })
      });
      const data = await response.json();
      setMessages((old) => [...old, { from: "bot", text: data.answer || data.message || "Please try again." }]);
    } catch {
      setMessages((old) => [...old, { from: "bot", text: "I can't reach the server right now. Please try again later." }]);
    } finally {
      setBusy(false);
    }
  }

  return (
    <>
      {open && <section className="chat-panel" aria-label="AI portfolio assistant">
        <header className="chat-head">
          <div className="chat-avatar"><Bot size={19} /></div>
          <div><strong>Ajay's AI Assistant</strong><span><i className="online-dot" /> Here to help</span></div>
          <button className="icon-button" onClick={() => setOpen(false)} aria-label="Close chat"><X size={19} /></button>
        </header>
        <div className="chat-messages">
          {messages.map((m, i) => <div key={i} className={`chat-bubble ${m.from}`}>{m.text}</div>)}
          {busy && <div className="chat-bubble bot">Thinking…</div>}
        </div>
        <form className="chat-form" onSubmit={sendMessage}>
          <input value={input} onChange={(e) => setInput(e.target.value)} placeholder="Ask about my work..." aria-label="Your message" />
          <button className="send-button" disabled={busy || !input.trim()} aria-label="Send message"><Send size={17} /></button>
        </form>
      </section>}
      <button className="chat-launcher" onClick={() => setOpen(!open)} aria-label="Open AI chat">
        {open ? <X size={21} /> : <><MessageCircle size={20} /><span>Ask my AI</span><Sparkles size={15} /></>}
      </button>
    </>
  );
}
