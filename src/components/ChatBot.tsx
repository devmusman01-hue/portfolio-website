import { useEffect, useRef, useState, type FormEvent } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Send, ArrowUpRight } from 'lucide-react';
import { useProfile } from '../hooks/usePortfolioData';
import { FIVERR_URL, WHATSAPP_URL } from '../lib/links';

type Action = { label: string; href?: string; scrollTo?: string };
type Message = { id: number; from: 'bot' | 'user'; text: string; actions?: Action[] };
type Answer = { text: string; actions?: Action[] };

const QUICK_QUESTIONS = ['What can you build?', 'How much does it cost?', 'How long does it take?', 'Show me your work', 'How do I hire you?'];

/** A friendly robot face, used for the launcher and the chat header. */
export function RobotFace({ size = 36, blink = true }: { size?: number; blink?: boolean }) {
  return (
    <svg width={size} height={size} viewBox="0 0 48 48" aria-hidden="true">
      <line x1="24" y1="5" x2="24" y2="11" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
      <circle cx="24" cy="5" r="3" fill="#5eead4">
        <animate attributeName="opacity" values="1;0.4;1" dur="2s" repeatCount="indefinite" />
      </circle>
      <rect x="7" y="11" width="34" height="28" rx="10" fill="currentColor" />
      <rect x="3" y="20" width="4" height="10" rx="2" fill="currentColor" />
      <rect x="41" y="20" width="4" height="10" rx="2" fill="currentColor" />
      <rect x="11" y="16" width="26" height="17" rx="7" fill="#0b1220" />
      <g>
        <ellipse cx="18.5" cy="23.5" rx="2.6" ry="3" fill="#5eead4" />
        <ellipse cx="29.5" cy="23.5" rx="2.6" ry="3" fill="#5eead4" />
        {blink && (
          <animateTransform
            attributeName="transform"
            type="scale"
            values="1 1;1 1;1 0.1;1 1"
            keyTimes="0;0.9;0.95;1"
            dur="4s"
            repeatCount="indefinite"
            additive="sum"
          />
        )}
      </g>
      <path d="M19.5 29 Q24 32 28.5 29" stroke="#5eead4" strokeWidth="2" fill="none" strokeLinecap="round" />
    </svg>
  );
}

function useAnswers() {
  const { profile } = useProfile();
  const email = profile?.email || 'usmananees040@gmail.com';
  const contactActions: Action[] = [
    { label: 'Hire on Fiverr', href: FIVERR_URL },
    { label: 'Email', href: `mailto:${email}` },
    { label: 'WhatsApp', href: WHATSAPP_URL },
    ...(profile?.linkedin_url ? [{ label: 'LinkedIn', href: profile.linkedin_url }] : []),
  ];

  const topics: { keys: RegExp; answer: Answer }[] = [
    {
      keys: /\b(hi|hello|hey|salam|assalam|aoa)\b/i,
      answer: { text: "Hello! 👋 Nice to meet you. Ask me anything about Muhammad's work, or pick a question below." },
    },
    {
      keys: /price|cost|budget|charge|rate|how much|quote|fee/i,
      answer: {
        text: "It depends on what you need, so every project gets its own quote. Share a short description of your idea and you'll get a clear price before any work starts.",
        actions: contactActions,
      },
    },
    {
      keys: /how long|time|timeline|deadline|fast|quick|weeks|days/i,
      answer: {
        text: 'Most MVPs and websites are ready in a few weeks, not months. You get regular updates the whole way, so you always know where things are.',
      },
    },
    {
      keys: /work|project|portfolio|example|sample|built before|typegenius|testgenius|resume/i,
      answer: {
        text: 'Some live products: TypeGenius (typing tests and races), TestGenius (free MCQ exam prep for students in Pakistan) and ResumeGenius (AI resume builder). Each has a case study on this page.',
        actions: [{ label: 'See projects', scrollTo: '#projects' }],
      },
    },
    {
      keys: /hire|start|contact|reach|talk|call|email|whatsapp|fiverr|linkedin|available/i,
      answer: {
        text: "Muhammad is available for freelance projects right now. Pick whichever way suits you and he'll get back to you quickly.",
        actions: contactActions,
      },
    },
    {
      keys: /\bai\b|chatbot|gpt|groq|automation|smart/i,
      answer: {
        text: 'Yes! He adds AI to products: chat assistants trained on your business, automatic writing and rewriting, and answers in English or Urdu.',
        actions: [{ label: 'Talk about AI', href: FIVERR_URL }],
      },
    },
    {
      keys: /tech|stack|react|next|supabase|database|language|tools/i,
      answer: {
        text: 'Main tools: React, Next.js, TypeScript and Tailwind CSS for the front end, and Supabase, PostgreSQL, Node.js and MongoDB behind it, plus Groq AI and Cloudinary.',
        actions: [{ label: 'See the tech globe', scrollTo: '#stack' }],
      },
    },
    {
      keys: /build|make|service|offer|website|web app|portal|dashboard|mvp|saas|\bapps?\b/i,
      answer: {
        text: 'Muhammad builds:\n• Startup MVPs: turn your idea into a real online product\n• Business web apps for bookings, orders and records\n• Websites that bring you customers\n• Portals and dashboards for customers, staff or students\n• AI features like chat assistants and auto-writing',
        actions: [{ label: 'See services', scrollTo: '#services' }],
      },
    },
    {
      keys: /where|location|country|pakistan|remote|based/i,
      answer: { text: 'He is based in Pakistan and works remotely with clients anywhere in the world.' },
    },
    {
      keys: /thank|great|cool|awesome|\bok(ay)?\b/i,
      answer: { text: "You're welcome! Anything else I can help with?" },
    },
  ];

  return (question: string): Answer => {
    const hit = topics.find((t) => t.keys.test(question));
    if (hit) return hit.answer;
    return {
      text: "Good question! I'm a small assistant, so Muhammad can answer that best himself. Reach him here:",
      actions: contactActions,
    };
  };
}

function ChatBot() {
  const [open, setOpen] = useState(false);
  const [showHint, setShowHint] = useState(false);
  const [typing, setTyping] = useState(false);
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState<Message[]>([
    { id: 0, from: 'bot', text: "Hi there! 👋 I'm Muhammad's assistant. How can I help you today?" },
  ]);
  const listRef = useRef<HTMLDivElement>(null);
  const nextId = useRef(1);
  const answer = useAnswers();

  // A small "need help?" bubble pops up once, a few seconds after load.
  useEffect(() => {
    const show = setTimeout(() => setShowHint(true), 4000);
    const hide = setTimeout(() => setShowHint(false), 12000);
    return () => {
      clearTimeout(show);
      clearTimeout(hide);
    };
  }, []);

  useEffect(() => {
    listRef.current?.scrollTo({ top: listRef.current.scrollHeight, behavior: 'smooth' });
  }, [messages, typing]);

  useEffect(() => {
    const openBot = () => setOpen(true);
    window.addEventListener('open-chatbot', openBot);
    return () => window.removeEventListener('open-chatbot', openBot);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false);
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  const ask = (text: string) => {
    const q = text.trim();
    if (!q || typing) return;
    setMessages((m) => [...m, { id: nextId.current++, from: 'user', text: q }]);
    setInput('');
    setTyping(true);
    setTimeout(() => {
      const a = answer(q);
      setMessages((m) => [...m, { id: nextId.current++, from: 'bot', ...a }]);
      setTyping(false);
    }, 650);
  };

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    ask(input);
  };

  const runAction = (a: Action) => {
    if (a.scrollTo) {
      setOpen(false);
      document.querySelector(a.scrollTo)?.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <>
      <AnimatePresence>
        {open && (
          <motion.div
            role="dialog"
            aria-label="Chat assistant"
            initial={{ opacity: 0, y: 20, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.96 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className="fixed z-50 bottom-24 right-3 left-3 sm:left-auto sm:right-6 sm:w-[380px] h-[min(560px,calc(100vh-8rem))] flex flex-col rounded-3xl bg-white shadow-2xl border border-neutral-200 overflow-hidden origin-bottom-right"
          >
            {/* Header */}
            <div className="flex items-center gap-3 px-5 py-4 bg-gradient-to-r from-primary-600 to-primary-700 text-white">
              <span className="w-11 h-11 rounded-2xl bg-white/15 flex items-center justify-center text-white">
                <RobotFace size={30} />
              </span>
              <div className="flex-1 min-w-0">
                <p className="font-semibold leading-tight">Muhammad&apos;s assistant</p>
                <p className="text-xs text-primary-100 flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-300" /> Online · replies instantly
                </p>
              </div>
              <button
                onClick={() => setOpen(false)}
                aria-label="Close chat"
                className="w-8 h-8 rounded-full hover:bg-white/15 flex items-center justify-center transition-colors"
              >
                <X size={18} />
              </button>
            </div>

            {/* Messages */}
            <div ref={listRef} className="flex-1 overflow-y-auto px-4 py-4 space-y-3 bg-neutral-50">
              {messages.map((m) => (
                <div key={m.id} className={`flex ${m.from === 'user' ? 'justify-end' : 'justify-start gap-2'}`}>
                  {m.from === 'bot' && (
                    <span className="mt-1 w-7 h-7 rounded-full bg-ink-950 text-primary-300 flex items-center justify-center flex-shrink-0">
                      <RobotFace size={20} blink={false} />
                    </span>
                  )}
                  <div className="max-w-[80%]">
                    <div
                      className={`px-3.5 py-2.5 text-sm leading-relaxed whitespace-pre-line rounded-2xl ${
                        m.from === 'user'
                          ? 'bg-primary-600 text-white rounded-br-md'
                          : 'bg-white text-neutral-800 border border-neutral-200 rounded-bl-md'
                      }`}
                    >
                      {m.text}
                    </div>
                    {m.actions && (
                      <div className="flex flex-wrap gap-1.5 mt-2">
                        {m.actions.map((a) =>
                          a.href ? (
                            <a
                              key={a.label}
                              href={a.href}
                              target={a.href.startsWith('mailto:') ? undefined : '_blank'}
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full bg-primary-50 text-primary-700 border border-primary-100 text-xs font-semibold hover:bg-primary-100 transition-colors"
                            >
                              {a.label}
                              <ArrowUpRight size={12} />
                            </a>
                          ) : (
                            <button
                              key={a.label}
                              onClick={() => runAction(a)}
                              className="px-3 py-1.5 rounded-full bg-primary-50 text-primary-700 border border-primary-100 text-xs font-semibold hover:bg-primary-100 transition-colors"
                            >
                              {a.label}
                            </button>
                          )
                        )}
                      </div>
                    )}
                  </div>
                </div>
              ))}

              {typing && (
                <div className="flex gap-2">
                  <span className="w-7 h-7 rounded-full bg-ink-950 text-primary-300 flex items-center justify-center">
                    <RobotFace size={20} blink={false} />
                  </span>
                  <div className="px-4 py-3 bg-white border border-neutral-200 rounded-2xl rounded-bl-md flex gap-1">
                    {[0, 1, 2].map((i) => (
                      <motion.span
                        key={i}
                        className="w-1.5 h-1.5 rounded-full bg-neutral-400"
                        animate={{ y: [0, -4, 0] }}
                        transition={{ duration: 0.6, repeat: Infinity, delay: i * 0.12 }}
                      />
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Quick questions */}
            <div className="flex gap-2 overflow-x-auto px-4 py-2.5 border-t border-neutral-100 bg-white [scrollbar-width:none]">
              {QUICK_QUESTIONS.map((q) => (
                <button
                  key={q}
                  onClick={() => ask(q)}
                  className="flex-shrink-0 px-3 py-1.5 rounded-full border border-neutral-200 text-xs font-medium text-neutral-700 hover:border-primary-300 hover:text-primary-700 transition-colors"
                >
                  {q}
                </button>
              ))}
            </div>

            {/* Input */}
            <form onSubmit={onSubmit} className="flex items-center gap-2 px-3 pb-3 pt-1 bg-white">
              <input
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Type your question..."
                className="flex-1 min-w-0 rounded-full bg-neutral-100 px-4 py-2.5 text-sm outline-none focus:ring-2 focus:ring-primary-300"
              />
              <button
                type="submit"
                aria-label="Send"
                disabled={!input.trim()}
                className="w-10 h-10 rounded-full bg-primary-600 text-white flex items-center justify-center disabled:opacity-40 hover:bg-primary-700 transition-colors"
              >
                <Send size={16} />
              </button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Launcher */}
      <div className="fixed z-50 bottom-5 right-4 sm:bottom-6 sm:right-6 flex items-center gap-3">
        <AnimatePresence>
          {showHint && !open && (
            <motion.button
              onClick={() => {
                setOpen(true);
                setShowHint(false);
              }}
              initial={{ opacity: 0, x: 10, scale: 0.9 }}
              animate={{ opacity: 1, x: 0, scale: 1 }}
              exit={{ opacity: 0, x: 10, scale: 0.9 }}
              className="hidden sm:block bg-white text-neutral-800 text-sm font-medium px-4 py-2.5 rounded-2xl rounded-br-md shadow-soft-lg border border-neutral-100"
            >
              Hi! How can I help you? 👋
            </motion.button>
          )}
        </AnimatePresence>
        <motion.button
          onClick={() => {
            setOpen((o) => !o);
            setShowHint(false);
          }}
          aria-label={open ? 'Close chat assistant' : 'Open chat assistant'}
          whileHover={{ scale: 1.06 }}
          whileTap={{ scale: 0.95 }}
          className="relative w-14 h-14 sm:w-16 sm:h-16 rounded-full bg-ink-950 text-primary-400 shadow-glow flex items-center justify-center ring-4 ring-primary-500/20"
        >
          <AnimatePresence mode="wait" initial={false}>
            {open ? (
              <motion.span key="x" initial={{ rotate: -90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} exit={{ rotate: 90, opacity: 0 }}>
                <X size={24} className="text-white" />
              </motion.span>
            ) : (
              <motion.span
                key="bot"
                initial={{ scale: 0.6, opacity: 0 }}
                animate={{ scale: 1, opacity: 1, y: [0, -3, 0] }}
                exit={{ scale: 0.6, opacity: 0 }}
                transition={{ y: { duration: 2.4, repeat: Infinity, ease: 'easeInOut' } }}
              >
                <RobotFace size={38} />
              </motion.span>
            )}
          </AnimatePresence>
          {!open && <span className="absolute top-0.5 right-0.5 w-3.5 h-3.5 rounded-full bg-emerald-400 border-2 border-ink-950" />}
        </motion.button>
      </div>
    </>
  );
}

export default ChatBot;
