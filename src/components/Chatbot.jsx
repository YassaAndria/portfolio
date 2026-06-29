import { useState, useRef, useEffect } from 'react';
import { MessageSquare, X, Send, Bot, User, PhoneCall, Sparkles } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { motion, AnimatePresence } from 'framer-motion';

// Helper defined outside component to avoid impure function warnings inside React render paths
let msgIdCounter = 0;
const createMessageHelper = (sender, text, showWhatsappLink = false) => {
  msgIdCounter += 1;
  const now = new Date();
  const time = now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  return {
    id: `msg-${msgIdCounter}-${now.getTime()}`,
    sender,
    text,
    time,
    showWhatsappLink
  };
};

const Chatbot = () => {
  const { lang } = useLanguage();
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([]);
  const [inputValue, setInputValue] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const chatEndRef = useRef(null);

  // Helper to check if text contains Arabic characters
  const isArabicText = (text) => /[\u0600-\u06FF]/.test(text);

  // Predefined Q&A Data for matching
  const chatbotData = {
    en: {
      welcome: "Hello! I am Dr. Peter's clinical assistant. How can I help you today?",
      typing: "Assistant is typing...",
      placeholder: "Type your question...",
      quickReplies: [
        { label: "About Dr. Peter", id: "about" },
        { label: "Dental Services", id: "services" },
        { label: "Clinic Location", id: "location" },
        { label: "Book Appointment", id: "booking" }
      ],
      responses: {
        about: "Dr. Peter Ragaey is a professional cosmetic dentist based in Cairo, Egypt. He is a Kasr Al Ainy (Cairo University) alumnus with over 7 years of academic and clinical experience. He currently practices at Cairo University Dental Hospital and private clinics, specializing in Hollywood smile design, premium veneers, and aesthetic dental restorations.",
        services: "Dr. Peter offers premium cosmetic and general dental services:\n• Hollywood Smile & Custom Porcelain Veneers\n• Advanced Teeth Whitening (Zoom & Laser)\n• Aesthetic Composite Fillings & Incisor Restoration\n• Dental Crowns & Bridges\n• Specialized Root Canal Treatments & Oral Surgery",
        location: "The clinics are located in Cairo, Egypt. Specifically, Dr. Peter practices at the Cairo University Dental Center and premium cosmetic clinics in Cairo. For exact locations, directions, or booking at the nearest clinic branch, you can contact us directly via WhatsApp.",
        booking: "To book an appointment, click the 'Book Appointment' button at the top of the page, or send a direct message on WhatsApp to +20 120 335 4990. Consultations are customized based on the case.",
        fallback: "I'm sorry, I didn't quite catch that. Would you like to check one of these popular topics, or click below to chat directly with Dr. Peter on WhatsApp?"
      },
      keywords: [
        { keys: ["doctor", "peter", "who", "experience", "credentials", "about", "bio", "alumni", "kasr", "cairo university"], responseId: "about" },
        { keys: ["service", "veneer", "whitening", "fillings", "composite", "root", "crown", "teeth", "treatment", "care"], responseId: "services" },
        { keys: ["location", "clinic", "address", "where", "map", "cairo", "egypt", "branch", "office"], responseId: "location" },
        { keys: ["book", "appointment", "reserve", "schedule", "price", "cost", "whatsapp", "phone", "contact", "number"], responseId: "booking" }
      ]
    },
    ar: {
      welcome: "مرحباً! أنا المساعد الافتراضي للدكتور بيتر رجائي. كيف يمكنني مساعدتك اليوم؟",
      typing: "المساعد يكتب...",
      placeholder: "اكتب سؤالك هنا...",
      quickReplies: [
        { label: "عن الدكتور بيتر", id: "about" },
        { label: "الخدمات العلاجية", id: "services" },
        { label: "موقع العيادة", id: "location" },
        { label: "حجز موعد", id: "booking" }
      ],
      responses: {
        about: "الدكتور بيتر رجائي هو طبيب أسنان تجميلي مقيم في القاهرة، خريج كلية طب الأسنان بقصر العيني، جامعة القاهرة. لديه أكثر من 7 سنوات من الخبرة الأكاديمية والسريرية، ويعمل حالياً في مستشفيات وعيادات جامعة القاهرة بالإضافة لعيادته الخاصة، متوجهاً بتصميم قشور الفينير، وتبييض الأسنان، والعلاجات الطبية والتركيبات التجميلية.",
        services: "يقدم الدكتور بيتر خدمات علاجية وتجميلية متقدمة تشمل:\n• ابتسامة هوليوود وقشور الفينير الخزفية الفاخرة\n• تبييض الأسنان المتطور (بتقنية زووم والليزر)\n• الحشوات التجميلية الضوئية وترميم القواطع الأمامية المتضررة\n• تيجان وجسور الأسنان\n• علاج الجذور الدقيق وجراحات الفم",
        location: "تقع العيادات في القاهرة، مصر. يمارس الدكتور بيتر عمله في مركز أسنان مستشفيات جامعة القاهرة بالإضافة لعيادات تجميل خاصة راقية بالقاهرة. للحصول على الموقع الجغرافي الدقيق أو حجز موعد في أقرب فرع، يمكنك التواصل معنا مباشرة عبر واتساب.",
        booking: "لحجز موعد، اضغط على زر 'حجز موعد' أعلى الصفحة، أو تواصل معنا مباشرة عبر واتساب على الرقم 4990 335 120 20+. يتم تقديم استشارات مخصصة بناءً على كل حالة.",
        fallback: "عذراً، لم أفهم سؤالك تماماً. هل ترغب في الاطلاع على أحد هذه المواضيع، أو الضغط أدناه للتواصل المباشر مع الدكتور بيتر عبر واتساب؟"
      },
      keywords: [
        { keys: ["دكتور", "بيتر", "من هو", "خبرة", "مؤهلات", "عن", "طبيب", "جامعة القاهرة", "القصر العيني"], responseId: "about" },
        { keys: ["خدمات", "علاج", "تجميل", "فينير", "تبييض", "حشو", "حشوة", "تركيبات", "تيجان", "جسور", "تلميع"], responseId: "services" },
        { keys: ["عنوان", "مكان", "عيادة", "موقع", "خريطة", "فرع", "القاهرة", "مصر", "وين"], responseId: "location" },
        { keys: ["حجز", "موعد", "سعر", "تكلفة", "واتساب", "اتصال", "تلفون", "رقم"], responseId: "booking" }
      ]
    }
  };

  const currentData = chatbotData[lang] || chatbotData.en;

  // Prepend the welcome message dynamically so it updates immediately when language changes
  const welcomeMessage = {
    id: 'welcome-msg',
    sender: 'bot',
    text: currentData.welcome,
    time: ''
  };
  const allMessages = [welcomeMessage, ...messages];

  // Scroll to bottom on new messages
  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isTyping]);

  const handleSendMessage = (textToSend) => {
    const text = textToSend || inputValue.trim();
    if (!text) return;

    // Add user message
    const userMsg = createMessageHelper('user', text);
    setMessages(prev => [...prev, userMsg]);
    if (!textToSend) setInputValue('');

    // Trigger typing state
    setIsTyping(true);

    setTimeout(() => {
      // Auto-detect language: if query has Arabic chars, use Arabic response catalog, else English
      const queryLang = isArabicText(text) ? 'ar' : lang; // fallback to active lang
      const targetData = chatbotData[queryLang] || chatbotData.en;

      const lowerText = text.toLowerCase();
      let matchedId = null;

      for (const item of targetData.keywords) {
        if (item.keys.some(key => lowerText.includes(key))) {
          matchedId = item.responseId;
          break;
        }
      }

      const botResponseText = matchedId
        ? targetData.responses[matchedId]
        : targetData.responses.fallback;

      const botMsg = createMessageHelper('bot', botResponseText, !matchedId || matchedId === 'booking');

      setMessages(prev => [...prev, botMsg]);
      setIsTyping(false);
    }, 1000);
  };

  const handleQuickReply = (id) => {
    const replyText = currentData.quickReplies.find(qr => qr.id === id)?.label || id;
    const userMsg = createMessageHelper('user', replyText);
    setMessages(prev => [...prev, userMsg]);
    setIsTyping(true);

    setTimeout(() => {
      const botMsg = createMessageHelper('bot', currentData.responses[id], id === 'booking');
      setMessages(prev => [...prev, botMsg]);
      setIsTyping(false);
    }, 800);
  };

  return (
    <div className={`fixed bottom-6 z-50 flex flex-col pointer-events-none transition-all duration-300 ${lang === 'ar' ? 'left-6 items-start' : 'right-6 items-end'
      }`}>
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 30, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 30, scale: 0.95 }}
            transition={{ duration: 0.3, ease: 'easeOut' }}
            className="w-[90vw] sm:w-[380px] h-[500px] rounded-[2rem] bg-white/95 dark:bg-neutral-900/95 backdrop-blur-md shadow-2xl border border-neutral-200/80 dark:border-neutral-800/80 flex flex-col overflow-hidden mb-4 pointer-events-auto"
            style={{ direction: lang === 'ar' ? 'rtl' : 'ltr' }}
          >
            {/* Header */}
            <div className="p-5 bg-neutral-950 text-white flex justify-between items-center relative">
              <div className="absolute top-0 right-0 left-0 h-[1px] bg-gradient-to-r from-transparent via-amber-400 to-transparent"></div>
              <div className="flex items-center space-x-3 rtl:space-x-reverse">
                <div className="w-10 h-10 rounded-full bg-amber-500/10 border border-amber-500/30 flex items-center justify-center text-amber-400">
                  <Bot size={20} />
                </div>
                <div>
                  <h3 className="font-semibold text-sm tracking-wide">
                    {lang === 'ar' ? 'مساعد د. بيتر' : 'Dr. Peter\'s Assistant'}
                  </h3>
                  <div className="flex items-center space-x-1.5 rtl:space-x-reverse mt-0.5">
                    <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
                    <span className="text-[10px] text-neutral-400 font-medium">
                      {lang === 'ar' ? 'نشط الآن' : 'Active Now'}
                    </span>
                  </div>
                </div>
              </div>
              <button
                onClick={() => setIsOpen(false)}
                className="p-2 rounded-full hover:bg-neutral-800 text-neutral-400 hover:text-white transition-colors cursor-pointer"
              >
                <X size={18} />
              </button>
            </div>

            {/* Message Area */}
            <div className="flex-1 overflow-y-auto p-5 space-y-4 select-text">
              {allMessages.map((msg) => {
                const isMsgArabic = isArabicText(msg.text);
                return (
                  <div
                    key={msg.id}
                    className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}
                  >
                    <div className={`flex items-start gap-2.5 max-w-[80%] ${msg.sender === 'user' ? 'flex-row-reverse' : ''}`}>
                      {/* Avatar */}
                      <div className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 shadow-sm border ${msg.sender === 'user'
                          ? 'bg-neutral-100 dark:bg-neutral-800 border-neutral-200 dark:border-neutral-700 text-neutral-600 dark:text-neutral-300'
                          : 'bg-amber-500/10 border-amber-500/20 text-amber-500'
                        }`}>
                        {msg.sender === 'user' ? <User size={14} /> : <Bot size={14} />}
                      </div>

                      {/* Bubble Content */}
                      <div className="space-y-1.5">
                        <div
                          className={`p-3.5 rounded-2xl text-xs leading-relaxed whitespace-pre-line ${msg.sender === 'user'
                              ? 'bg-amber-600 text-white rounded-tr-none'
                              : 'bg-neutral-100 dark:bg-neutral-800/80 text-neutral-800 dark:text-neutral-200 rounded-tl-none border border-neutral-200/40 dark:border-neutral-800/40'
                            }`}
                          style={{
                            direction: isMsgArabic ? 'rtl' : 'ltr',
                            textAlign: isMsgArabic ? 'right' : 'left'
                          }}
                        >
                          {msg.text}

                          {/* WhatsApp Link Integration */}
                          {msg.showWhatsappLink && (
                            <div className="mt-3 pt-2.5 border-t border-neutral-200/50 dark:border-neutral-700/50">
                              <a
                                href="https://wa.me/201203354990?text=Hello%20Dr.%20Peter,%20I%20would%20like%20to%20book%20a%20consultation."
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-1.5 text-[10px] font-bold text-emerald-600 dark:text-emerald-400 hover:underline"
                              >
                                <PhoneCall size={12} />
                                <span>{lang === 'ar' ? 'تواصل عبر واتساب' : 'Chat on WhatsApp'}</span>
                              </a>
                            </div>
                          )}
                        </div>
                        {msg.time && (
                          <span className="block text-[8px] text-neutral-400 text-right px-1">
                            {msg.time}
                          </span>
                        )}
                      </div>
                    </div>
                  </div>
                );
              })}

              {isTyping && (
                <div className="flex justify-start">
                  <div className="flex items-start gap-2.5 max-w-[80%]">
                    <div className="w-8 h-8 rounded-full bg-amber-500/10 border border-amber-500/20 text-amber-500 flex items-center justify-center shrink-0">
                      <Bot size={14} />
                    </div>
                    <div className="p-3.5 rounded-2xl bg-neutral-100 dark:bg-neutral-800/80 border border-neutral-200/40 dark:border-neutral-800/40 text-neutral-400 dark:text-neutral-500 flex items-center space-x-1">
                      <div className="w-1.5 h-1.5 rounded-full bg-neutral-400 dark:bg-neutral-500 animate-bounce" style={{ animationDelay: '0ms' }}></div>
                      <div className="w-1.5 h-1.5 rounded-full bg-neutral-400 dark:bg-neutral-500 animate-bounce" style={{ animationDelay: '150ms' }}></div>
                      <div className="w-1.5 h-1.5 rounded-full bg-neutral-400 dark:bg-neutral-500 animate-bounce" style={{ animationDelay: '300ms' }}></div>
                    </div>
                  </div>
                </div>
              )}
              <div ref={chatEndRef} />
            </div>

            {/* Quick Replies */}
            {messages.length === 0 && !isTyping && (
              <div className="px-5 py-3 border-t border-neutral-100 dark:border-neutral-800/80 bg-neutral-50/50 dark:bg-neutral-900/20 flex flex-wrap gap-2">
                {currentData.quickReplies.map((qr) => (
                  <button
                    key={qr.id}
                    onClick={() => handleQuickReply(qr.id)}
                    className="py-1.5 px-3 rounded-full border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-900 text-[10px] font-semibold text-neutral-600 dark:text-neutral-400 hover:border-amber-500 dark:hover:border-amber-400 hover:text-amber-600 dark:hover:text-amber-400 transition-all cursor-pointer shadow-sm"
                  >
                    {qr.label}
                  </button>
                ))}
              </div>
            )}

            {/* Input Bar */}
            <form
              onSubmit={(e) => {
                e.preventDefault();
                handleSendMessage();
              }}
              className="p-4 border-t border-neutral-200/50 dark:border-neutral-800/50 bg-white dark:bg-neutral-900 flex gap-2 items-center"
            >
              <input
                type="text"
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                placeholder={currentData.placeholder}
                className="flex-1 bg-neutral-50 dark:bg-neutral-950 border border-neutral-200 dark:border-neutral-800 rounded-full py-2.5 px-4 text-xs focus:outline-none focus:border-amber-500 dark:focus:border-amber-400 text-neutral-800 dark:text-neutral-200 transition-colors"
              />
              <button
                type="submit"
                className="w-9 h-9 rounded-full bg-neutral-950 dark:bg-white text-white dark:text-neutral-950 flex items-center justify-center hover:bg-neutral-800 dark:hover:bg-neutral-100 transition-colors cursor-pointer"
              >
                <Send size={14} className={lang === 'ar' ? 'rotate-180' : ''} />
              </button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Floating Launcher Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-14 h-14 rounded-full bg-neutral-950 hover:bg-neutral-800 dark:bg-white dark:hover:bg-neutral-100 text-white dark:text-neutral-950 shadow-2xl flex items-center justify-center transition-all duration-300 transform hover:scale-105 active:scale-95 cursor-pointer relative pointer-events-auto border border-neutral-800 dark:border-neutral-200/20 group"
      >
        <span className="absolute inset-0 rounded-full bg-amber-500/10 dark:bg-amber-400/15 animate-ping opacity-75"></span>
        <AnimatePresence mode="wait">
          {isOpen ? (
            <motion.div
              key="close"
              initial={{ rotate: -90, opacity: 0 }}
              animate={{ rotate: 0, opacity: 1 }}
              exit={{ rotate: 90, opacity: 0 }}
              transition={{ duration: 0.2 }}
            >
              <X size={22} />
            </motion.div>
          ) : (
            <motion.div
              key="chat"
              initial={{ rotate: 90, opacity: 0 }}
              animate={{ rotate: 0, opacity: 1 }}
              exit={{ rotate: -90, opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="flex items-center justify-center relative"
            >
              <MessageSquare size={22} />
              <Sparkles size={10} className="absolute -top-1.5 -right-1.5 text-amber-500 dark:text-amber-400 animate-pulse" />
            </motion.div>
          )}
        </AnimatePresence>
      </button>
    </div>
  );
};

export default Chatbot;
