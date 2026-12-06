import { useEffect, useRef, useState } from 'react';
import { ArrowRight, Send, X } from 'lucide-react';
import { COMPANY_INFO, EQUIPMENT_LIST } from '../data/equipmentCatalog';

const QUICK_PROMPTS = [
  'Show Bakery Ovens',
  'LPG Cooking Ranges',
  'AutoCAD Planning?',
  'Hyderabad Contact',
];

function getBotReply(query) {
  const q = query.trim().toLowerCase();

  if (q.includes('autocad') || q.includes('plan') || q.includes('design') || q.includes('layout')) {
    return {
      text: 'Yes! We plan and AutoCAD design commercial kitchens for higher productivity and optimum space usage before manufacturing.',
      products: [],
    };
  }

  if (q.includes('contact') || q.includes('phone') || q.includes('address') || q.includes('hyderabad') || q.includes('location')) {
    return {
      text: `Our manufacturing unit is in ${COMPANY_INFO.address}. Call or WhatsApp +91 ${COMPANY_INFO.phones[0]} / ${COMPANY_INFO.phones[1]}, or email ${COMPANY_INFO.emails[0]}.`,
      products: [],
    };
  }

  if (q.includes('lpg') || q.includes('steam') || q.includes('electric')) {
    const fuelMatches = EQUIPMENT_LIST.filter((item) =>
      item.power.toLowerCase().includes(q.includes('lpg') ? 'lpg' : q.includes('steam') ? 'steam' : 'electrical')
    ).slice(0, 3);
    return {
      text: `We manufacture multi-operated equipment for LPG, Steam, and Electrical lines. Here are a few matching models:`,
      products: fuelMatches,
    };
  }

  // Search equipment names by words in query
  const words = q.split(/\s+/).filter((w) => w.length > 2);
  const matches = EQUIPMENT_LIST.filter((item) => {
    const name = item.name.toLowerCase();
    return words.some((w) => name.includes(w));
  }).slice(0, 3);

  if (matches.length > 0) {
    return {
      text: `Here are matching models from our ${COMPANY_INFO.brandWorld} catalog:`,
      products: matches,
    };
  }

  return {
    text: `I’m a sample AI kitchen assistant. Ask me about equipment like "Deck Oven", "Biryani Range", "3 Sink Unit", "Deep Freezer", AutoCAD planning, or our Hyderabad contact details.`,
    products: [],
  };
}

function ChatbotIcon({ size = 24 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M12 3v3" />
      <circle cx="12" cy="2.5" r="1" fill="currentColor" stroke="none" />
      <rect x="4" y="6" width="16" height="12" rx="4" />
      <path d="M9 18l-3 3v-3" />
      <circle cx="9.5" cy="11.5" r="1.2" fill="currentColor" stroke="none" />
      <circle cx="14.5" cy="11.5" r="1.2" fill="currentColor" stroke="none" />
      <path d="M9.5 14.8c.7.6 1.5.9 2.5.9s1.8-.3 2.5-.9" />
    </svg>
  );
}

export default function ChatWidget({ onOpenProduct }) {
  const [isOpen, setIsOpen] = useState(false);
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState([
    {
      id: 'welcome',
      sender: 'bot',
      text: 'Hello! I’m the Hind Kitchen World sample AI assistant. How can I help with your commercial kitchen project?',
      products: [],
    },
  ]);
  const endRef = useRef(null);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isOpen]);

  const sendMessage = (text) => {
    const trimmed = text.trim();
    if (!trimmed) return;

    const userMsg = { id: `u-${Date.now()}`, sender: 'user', text: trimmed, products: [] };
    const reply = getBotReply(trimmed);
    const botMsg = { id: `b-${Date.now() + 1}`, sender: 'bot', ...reply };

    setMessages((prev) => [...prev, userMsg, botMsg]);
    setInput('');
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    sendMessage(input);
  };

  return (
    <div className="chat-widget-root">
      {isOpen && (
        <div className="chat-panel" role="dialog" aria-label="AI Kitchen Assistant">
          <div className="chat-header">
            <div className="chat-header-info">
              <div className="chat-avatar">
                <ChatbotIcon size={18} />
              </div>
              <div>
                <div className="chat-title">Hind AI Assistant</div>
                <div className="chat-subtitle">Kitchen Advisor</div>
              </div>
            </div>
            <button
              type="button"
              className="chat-close-btn"
              aria-label="Close AI chat"
              onClick={() => setIsOpen(false)}
            >
              <X size={17} />
            </button>
          </div>

          <div className="chat-messages">
            {messages.map((msg) => (
              <div key={msg.id} className={`chat-bubble-wrap ${msg.sender}`}>
                <div className={`chat-bubble ${msg.sender}`}>{msg.text}</div>
                {msg.products?.length > 0 && (
                  <div className="chat-product-chips">
                    {msg.products.map((prod) => (
                      <button
                        key={prod.id}
                        type="button"
                        className="chat-product-link"
                        onClick={() => {
                          setIsOpen(false);
                          onOpenProduct?.(prod);
                        }}
                      >
                        <span>{prod.name}</span>
                        <ArrowRight size={12} />
                      </button>
                    ))}
                  </div>
                )}
              </div>
            ))}
            <div ref={endRef} />
          </div>

          <div className="chat-quick-row">
            {QUICK_PROMPTS.map((prompt) => (
              <button
                key={prompt}
                type="button"
                className="chat-quick-chip"
                onClick={() => sendMessage(prompt)}
              >
                {prompt}
              </button>
            ))}
          </div>

          <form className="chat-input-bar" onSubmit={handleSubmit}>
            <input
              type="text"
              className="chat-input"
              placeholder="Ask about ovens, ranges, AutoCAD..."
              value={input}
              onChange={(e) => setInput(e.target.value)}
            />
            <button type="submit" className="chat-send-btn" aria-label="Send message">
              <Send size={15} />
            </button>
          </form>
        </div>
      )}

      <button
        type="button"
        className="chat-fab chat-fab-icon-only"
        aria-label={isOpen ? 'Close AI Kitchen Assistant' : 'Open AI Kitchen Assistant'}
        onClick={() => setIsOpen((prev) => !prev)}
      >
        {isOpen ? <X size={22} /> : <ChatbotIcon size={24} />}
      </button>
    </div>
  );
}

