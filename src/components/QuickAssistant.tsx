import { useState, type FormEvent } from 'react';
import {
  Bot,
  X,
  Send,
  Calendar,
  Sparkles,
  ExternalLink
} from 'lucide-react';
import { CodeCraftIcon } from './CodeCraftLogo';
import {
  CONTACT_EMAIL,
  CONTACT_PHONE_DISPLAY,
  WHATSAPP_NUMBER
} from '../data/siteContent';

interface ChatMessage {
  sender: 'bot' | 'user';
  text: string;
}

const quickPrompts = [
  {
    label: '💻 Services & Stack',
    query: 'What services and technologies do you offer?'
  },
  {
    label: '⏱️ Timeline',
    query: 'How long does a project take?'
  },
  {
    label: '📦 Custom Quote',
    query: 'How do I get a custom quote?'
  },
  {
    label: '📅 Book 15-Min Call',
    query: 'How can I book a free consultation call?'
  }
];

function generateReply(input: string): string {
  const q = input.toLowerCase();

  if (q.includes('price') || q.includes('cost') || q.includes('quote') || q.includes('package') || q.includes('මිල') || q.includes('gana')) {
    return `We tailor every quote to your exact features (Starter, Professional, or Enterprise). Try our interactive Scope Estimator on this page or message us on WhatsApp (${CONTACT_PHONE_DISPLAY}) for a fast personalized quote!`;
  }
  if (q.includes('time') || q.includes('long') || q.includes('week') || q.includes('දවස්') || q.includes('කාලය')) {
    return 'Landing pages & starter sites typically launch in 1–2 weeks, while full-stack web & Flutter/React Native mobile apps take 3–6 weeks with weekly live previews.';
  }
  if (q.includes('call') || q.includes('meet') || q.includes('book') || q.includes('consult')) {
    return `You can book a free 15-minute Google Meet / WhatsApp discovery call anytime! Click "Book Free 15-Min Call" below or message ${CONTACT_PHONE_DISPLAY}.`;
  }
  if (q.includes('mobile') || q.includes('app') || q.includes('flutter') || q.includes('android') || q.includes('ios')) {
    return 'We build high-performance iOS & Android apps using Flutter, React Native (Expo), and native Kotlin — complete with Supabase, Firebase, or Spring Boot/Node backends.';
  }
  if (q.includes('service') || q.includes('stack') || q.includes('tech') || q.includes('web')) {
    return 'We specialize in Next.js/React Web Platforms, Flutter & React Native Mobile Apps, Cloud Databases (PostgreSQL, Supabase, Firebase), UI/UX Design, and AI/OCR Automation.';
  }
  return `Thanks for reaching out! You can connect directly with our engineering team on WhatsApp (${CONTACT_PHONE_DISPLAY}) or email ${CONTACT_EMAIL} — we reply within a few hours.`;
}

export function QuickAssistant() {
  const [isOpen, setIsOpen] = useState(false);
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      sender: 'bot',
      text: '👋 Hi! I’m the CodeCraft Smart Assistant. Ask me about our Web/Mobile services, timelines, custom quotes, or book a free 15-min discovery call!'
    }
  ]);

  const sendQuery = (text: string) => {
    const trimmed = text.trim();
    if (!trimmed) return;
    const reply = generateReply(trimmed);
    setMessages((prev) => [
      ...prev,
      { sender: 'user', text: trimmed },
      { sender: 'bot', text: reply }
    ]);
    setInput('');
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    sendQuery(input);
  };

  const bookCallUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
    "Hi CodeCraft Solutions! I'd like to schedule a free 15-minute online consultation call to discuss my project."
  )}`;

  return (
    <div className="fixed bottom-3.5 right-3.5 sm:bottom-6 sm:right-6 pb-[env(safe-area-inset-bottom)] z-40 flex flex-col items-end gap-2.5 sm:gap-3">
      {/* Expandable Assistant Chat Panel */}
      {isOpen && (
        <div className="w-[calc(100vw-1.75rem)] max-w-[370px] rounded-3xl glass-panel bg-navy-900/95 border border-cyan-500/40 shadow-[0_25px_70px_rgba(0,0,0,0.85)] overflow-hidden">
          {/* Header */}
          <div className="px-4 py-3.5 bg-gradient-to-r from-navy-800 to-navy-900 border-b border-gray-800 flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <CodeCraftIcon size={34} />
              <div>
                <div className="text-xs font-extrabold text-white flex items-center gap-1.5">
                  CodeCraft AI Guide
                  <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
                </div>
                <div className="text-[10px] text-cyan-300">
                  Instant Answers · EN / සිං
                </div>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setIsOpen(false)}
              aria-label="Close assistant"
              className="p-1.5 rounded-lg text-gray-400 hover:text-white hover:bg-gray-800 transition-colors cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* Messages */}
          <div className="p-4 max-h-64 overflow-y-auto space-y-3 text-xs">
            {messages.map((m, idx) => (
              <div
                key={idx}
                className={`flex ${
                  m.sender === 'user' ? 'justify-end' : 'justify-start'
                }`}
              >
                <div
                  className={`max-w-[85%] px-3.5 py-2.5 rounded-2xl leading-relaxed ${
                    m.sender === 'user'
                      ? 'bg-gradient-to-r from-cyan-400 to-emerald-400 text-navy-900 font-semibold rounded-br-sm'
                      : 'bg-navy-800/90 border border-gray-700/80 text-gray-200 rounded-bl-sm'
                  }`}
                >
                  {m.text}
                </div>
              </div>
            ))}
          </div>

          {/* Quick Prompt Chips */}
          <div className="px-4 pb-2 flex flex-wrap gap-1.5">
            {quickPrompts.map((qp) => (
              <button
                key={qp.label}
                type="button"
                onClick={() => sendQuery(qp.query)}
                className="px-2.5 py-1 rounded-full text-[11px] font-medium bg-navy-800 border border-gray-700 text-cyan-200 hover:border-cyan-400 transition-colors cursor-pointer"
              >
                {qp.label}
              </button>
            ))}
          </div>

          {/* Direct 15-Min Call Booking Action */}
          <div className="px-4 py-2">
            <a
              href={bookCallUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full py-2 px-3 rounded-xl text-xs font-bold bg-cyan-500/15 border border-cyan-400/40 text-cyan-300 hover:bg-cyan-500/25 transition-colors flex items-center justify-center gap-1.5"
            >
              <Calendar className="w-3.5 h-3.5 text-green-400" />
              Book Free 15-Min Discovery Call
              <ExternalLink className="w-3 h-3" />
            </a>
          </div>

          {/* Input Form */}
          <form
            onSubmit={handleSubmit}
            className="p-3 border-t border-gray-800 flex items-center gap-2 bg-navy-900"
          >
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask about web, mobile, quotes..."
              className="flex-1 bg-navy-800 border border-gray-700 rounded-xl px-3 py-2 text-base sm:text-xs text-white focus:outline-none focus:border-cyan-400"
            />
            <button
              type="submit"
              aria-label="Send question"
              className="p-2.5 sm:p-2 rounded-xl bg-gradient-to-r from-cyan-400 to-green-400 text-navy-900 hover:opacity-95 transition-opacity cursor-pointer shrink-0"
            >
              <Send className="w-3.5 h-3.5" />
            </button>
          </form>
        </div>
      )}

      {/* Floating Dock: AI Assistant Toggle + Pulsing WhatsApp Button */}
      <div className="flex items-center gap-2.5 sm:gap-3">
        <button
          type="button"
          onClick={() => setIsOpen((prev) => !prev)}
          aria-label="Toggle CodeCraft Smart Assistant"
          title="Ask CodeCraft AI Guide"
          className="h-11 sm:h-12 px-3.5 sm:px-4 rounded-full glass-panel bg-navy-900/90 border border-cyan-400/50 text-cyan-300 hover:border-cyan-300 hover:text-white shadow-[0_0_20px_rgba(34,211,238,0.3)] flex items-center gap-1.5 sm:gap-2 text-xs font-bold transition-all hover:scale-105 cursor-pointer"
        >
          {isOpen ? (
            <>
              <X className="w-4 h-4" />
              Close
            </>
          ) : (
            <>
              <Bot className="w-4 h-4 text-cyan-400" />
              <span>AI</span>
              <span className="hidden sm:inline">Guide</span>
              <Sparkles className="w-3 h-3 text-green-400" />
            </>
          )}
        </button>

        <a
          href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
            "Hi CodeCraft Solutions! I'd love to discuss a new project."
          )}`}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Chat on WhatsApp"
          title="Chat on WhatsApp"
          className="relative w-12 h-12 sm:w-14 sm:h-14 rounded-full bg-gradient-to-tr from-green-500 to-emerald-400 text-navy-900 flex items-center justify-center shadow-[0_0_25px_rgba(34,197,94,0.55)] hover:scale-110 transition-transform duration-300"
        >
          <span className="absolute inset-0 rounded-full border-2 border-green-400 animate-pulse-ring pointer-events-none" />
          <svg
            className="w-6 h-6 sm:w-7 sm:h-7"
            fill="currentColor"
            viewBox="0 0 24 24"
            aria-hidden="true"
          >
            <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
          </svg>
        </a>
      </div>
    </div>
  );
}
