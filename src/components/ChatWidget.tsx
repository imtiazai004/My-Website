import { useEffect, useRef, useState, type FormEvent } from 'react';
import { MessageCircle, X } from 'lucide-react';

type Message = { role: 'user' | 'assistant'; content: string };

const GREETING: Message = {
  role: 'assistant',
  content: "Hi, I am the AI assistant for AI Soft Tech Solution. Ask about our services, or tell me what you want to build.",
};

export default function ChatWidget() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([GREETING]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [showLeadForm, setShowLeadForm] = useState(false);
  const [leadCaptured, setLeadCaptured] = useState(false);
  const [leadForm, setLeadForm] = useState({ name: '', email: '' });
  const [leadSaving, setLeadSaving] = useState(false);
  const logRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const log = logRef.current;
    log?.scrollTo({ top: log.scrollHeight });
  }, [messages, showLeadForm, loading]);

  const sendMessage = async (e: FormEvent) => {
    e.preventDefault();
    const text = input.trim();
    if (!text || loading) return;

    const userMsg: Message = { role: 'user', content: text };
    const updated = [...messages, userMsg];
    setMessages(updated);
    setInput('');
    setLoading(true);

    try {
      const res = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ messages: updated }),
      });

      let data: any = {};
      try {
        data = await res.json();
      } catch {
        setMessages(prev => [...prev, { role: 'assistant', content: 'Service is temporarily unavailable. Please try again in a moment.' }]);
        return;
      }

      if (!data.message) {
        setMessages(prev => [...prev, { role: 'assistant', content: 'I\'m having trouble responding right now. Please try again shortly.' }]);
        return;
      }

      setMessages(prev => [...prev, { role: 'assistant', content: data.message }]);
      if (data.requestContact && !leadCaptured && !showLeadForm) {
        setTimeout(() => setShowLeadForm(true), 400);
      }
    } catch {
      setMessages(prev => [...prev, {
        role: 'assistant',
        content: 'Network error. Please check your connection and try again.',
      }]);
    } finally {
      setLoading(false);
    }
  };

  const handleLeadSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!leadForm.email.trim()) return;
    setLeadSaving(true);
    try {
      const { sendContactMessage } = await import('../services/dataService');
      await sendContactMessage(
        leadForm.email.trim(),
        `[Chat Lead] Name: ${leadForm.name || 'Not provided'} — Interested visitor from AI chat widget.`
      );
      setLeadCaptured(true);
      setShowLeadForm(false);
      setMessages(prev => [...prev, {
        role: 'assistant',
        content: `Thank you${leadForm.name ? `, ${leadForm.name}` : ''}! We'll reach out to you at ${leadForm.email} very soon. Is there anything else I can help you with?`,
      }]);
    } catch {
      setMessages(prev => [...prev, {
        role: 'assistant',
        content: 'Sorry, there was an issue. Please try our contact form on the website.',
      }]);
    } finally {
      setLeadSaving(false);
    }
  };

  return (
    <>
      {isOpen && (
        <section className="cw" aria-label="Chat with our AI assistant">
          <header>
            AI assistant
            <button type="button" onClick={() => setIsOpen(false)} aria-label="Close chat"><X size={20} aria-hidden="true" /></button>
          </header>
          <div className="log" ref={logRef} aria-live="polite">
            {messages.map((m, i) => <p key={i} className={m.role === 'user' ? 'us' : undefined}>{m.content}</p>)}
            {loading && <p>Typing</p>}
            {showLeadForm && !leadCaptured && (
              <form className="lead" onSubmit={handleLeadSubmit}>
                <b>Leave your details and we will get back to you.</b>
                <input type="text" aria-label="Your name (optional)" placeholder="Your name (optional)" autoComplete="name" value={leadForm.name} onChange={(e) => setLeadForm((p) => ({ ...p, name: e.target.value }))} />
                <input type="email" aria-label="Your email" placeholder="Your email" autoComplete="email" required value={leadForm.email} onChange={(e) => setLeadForm((p) => ({ ...p, email: e.target.value }))} />
                <button type="submit" className="btn" disabled={leadSaving}>{leadSaving ? 'Sending' : 'Send'}</button>
                <button type="button" className="lnk" onClick={() => setShowLeadForm(false)}>Not now</button>
              </form>
            )}
          </div>
          <form onSubmit={sendMessage}>
            <input type="text" aria-label="Your message" placeholder="Type your message" value={input} onChange={(e) => setInput(e.target.value)} />
            <button type="submit" className="btn" disabled={loading || !input.trim()}>Send</button>
          </form>
          <small>Answers come from an AI and can be wrong.</small>
        </section>
      )}
      <button type="button" className="cw-btn" onClick={() => setIsOpen((p) => !p)} aria-expanded={isOpen} aria-label={isOpen ? 'Close chat' : 'Open chat'}>
        {isOpen ? <X aria-hidden="true" /> : <MessageCircle aria-hidden="true" />}
      </button>
    </>
  );
}
