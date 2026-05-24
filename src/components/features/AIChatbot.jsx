import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MessageSquare, X, Send, Bot } from 'lucide-react';

const quickReplies = [
  'Book an appointment',
  'View services & prices',
  'Opening hours',
  'Membership plans',
];

const responses = {
  'book an appointment': 'I\'d love to help you book! Head to our booking section or call us at +1 (310) 555-0199. Would you like me to guide you there?',
  'view services': 'We offer Hair Styling (from $85), Hair Coloring ($150+), Bridal Makeup ($250+), Skincare, Nails, and Spa & Massage. Which interests you?',
  'opening hours': 'We\'re open Mon–Fri 9AM–8PM, Saturday 10AM–6PM, and Sunday 11AM–5PM. Beverly Hills flagship location.',
  'membership': 'Our membership tiers: Essence ($99/mo), Radiance ($199/mo), and Opulence ($399/mo). Radiance is our most popular plan!',
  default: 'Thank you for reaching out! For personalized assistance, please call +1 (310) 555-0199 or use our booking form. How else can I help?',
};

function getReply(text) {
  const lower = text.toLowerCase();
  if (lower.includes('book') || lower.includes('appointment')) return responses['book an appointment'];
  if (lower.includes('service') || lower.includes('price')) return responses['view services'];
  if (lower.includes('hour') || lower.includes('open')) return responses['opening hours'];
  if (lower.includes('member')) return responses['membership'];
  return responses.default;
}

export default function AIChatbot() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState([
    {
      role: 'bot',
      text: 'Welcome to Lumière Salon! I\'m your AI concierge. How may I assist you today?',
    },
  ]);
  const [input, setInput] = useState('');
  const bottomRef = useRef(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const send = (text) => {
    if (!text.trim()) return;
    setMessages((m) => [...m, { role: 'user', text }]);
    setInput('');
    setTimeout(() => {
      setMessages((m) => [...m, { role: 'bot', text: getReply(text) }]);
    }, 600);
  };

  return (
    <>
      <motion.button
        type="button"
        onClick={() => setOpen(!open)}
        className="fixed bottom-24 left-6 z-50 w-14 h-14 rounded-full glass flex items-center justify-center text-luxury-gold hover:border-luxury-gold/40 shadow-lg md:bottom-8"
        whileHover={{ scale: 1.05 }}
        aria-label={open ? 'Close chat' : 'Open AI assistant'}
      >
        {open ? <X size={22} /> : <Bot size={22} />}
      </motion.button>

      <AnimatePresence>
        {open && (
          <motion.div
            className="fixed bottom-40 left-6 z-50 w-[min(100vw-3rem,380px)] glass rounded-2xl overflow-hidden shadow-2xl md:bottom-24"
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
          >
            <div className="px-5 py-4 border-b border-luxury-gold/10 flex items-center gap-3">
              <div className="w-8 h-8 rounded-full bg-luxury-gold/20 flex items-center justify-center">
                <MessageSquare size={16} className="text-luxury-gold" />
              </div>
              <div>
                <p className="text-sm font-medium text-luxury-white">Lumière AI</p>
                <p className="text-xs text-luxury-gold">Online · Instant replies</p>
              </div>
            </div>

            <div className="h-72 overflow-y-auto p-4 space-y-3">
              {messages.map((msg, i) => (
                <div
                  key={i}
                  className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
                >
                  <div
                    className={`max-w-[85%] px-4 py-2.5 rounded-2xl text-sm leading-relaxed ${
                      msg.role === 'user'
                        ? 'bg-luxury-gold text-luxury-black rounded-br-sm'
                        : 'bg-luxury-black/60 text-luxury-cream/80 rounded-bl-sm'
                    }`}
                  >
                    {msg.text}
                  </div>
                </div>
              ))}
              <div ref={bottomRef} />
            </div>

            <div className="px-4 pb-3 flex flex-wrap gap-2">
              {quickReplies.map((q) => (
                <button
                  key={q}
                  type="button"
                  onClick={() => send(q)}
                  className="text-xs px-3 py-1.5 rounded-full border border-luxury-gold/20 text-luxury-cream/70 hover:border-luxury-gold/50 transition-colors"
                >
                  {q}
                </button>
              ))}
            </div>

            <form
              className="p-4 border-t border-luxury-gold/10 flex gap-2"
              onSubmit={(e) => {
                e.preventDefault();
                send(input);
              }}
            >
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Ask anything..."
                className="flex-1 px-4 py-2.5 rounded-xl bg-luxury-black/50 border border-luxury-gold/15 text-sm text-luxury-cream focus:outline-none focus:border-luxury-gold/40"
                aria-label="Chat message"
              />
              <button
                type="submit"
                className="w-10 h-10 rounded-xl bg-luxury-gold flex items-center justify-center text-luxury-black hover:bg-[#e8c547] transition-colors"
                aria-label="Send message"
              >
                <Send size={16} />
              </button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
