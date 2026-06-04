// src/components/AIChatbot.jsx - Copy paste this entire code
import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const AIChatbot = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([
    { text: "👋 Hi! I'm Shristi's AI Assistant. Ask me about her skills, projects, experience, or contact information!", isUser: false }
  ]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  // AI Response Function - Complete Knowledge Base
  const getAIResponse = async (userMessage) => {
    setIsTyping(true);
    await new Promise(resolve => setTimeout(resolve, 800));
    
    const lowerMessage = userMessage.toLowerCase();
    let response = "";
    
    // Complete Knowledge Base
    if (lowerMessage.includes("skill") || lowerMessage.includes("technology") || lowerMessage.includes("tech knows")) {
      response = "🎯 **Shristi's Technical Skills:**\n\n**Frontend:** React.js, JavaScript, HTML5, CSS3, Ant Design (Antd), Responsive Web Design\n\n**Backend:** Python, Django, REST API Development\n\n**Tools & Platforms:** Git, GitHub, Postman, VS Code, Canva\n\n**Other Skills:** API Integration, UI/UX Basics, Problem Solving";
    }
    else if (lowerMessage.includes("project")) {
      response = "📁 **Shristi's Major Projects:**\n\n**1. Samajik Portal** - Community Management Web Application\n• Member profiles management\n• Matrimony module\n• Job portal integration\n• News & notifications\n• Social activities tracking\n\n**2. Dental Care** - Dental Clinic Management System\n• Appointment booking system\n• Patient records management\n• Admin dashboard\n• Authentication system\n\n**3. Creative Cube** - Furniture E-commerce Platform\n• Product listings\n• Shopping cart functionality\n• User authentication\n• Order management";
    }
    else if (lowerMessage.includes("experience") || lowerMessage.includes("internship")) {
      response = "💼 **Internship Experience:**\n\n**Company:** YashviTech IT Solution Pvt. Ltd.\n**Duration:** 6 Months\n**Role:** Software Developer Intern\n\n**Key Achievements:**\n✅ Developed responsive web applications using React.js and Django\n✅ Worked on both frontend and backend development for real-world client projects\n✅ Created reusable UI components and integrated REST APIs\n✅ Implemented authentication, forms, dashboards, and CRUD operations\n✅ Collaborated with team members using Git for version control\n✅ Tested APIs using Postman and fixed bugs to improve performance";
    }
    else if (lowerMessage.includes("contact") || lowerMessage.includes("email") || lowerMessage.includes("reach")) {
      response = "📫 **Contact Information:**\n\n✉️ **Email:** Pihutiwari9595@gmail.com\n\n🔗 **LinkedIn:** linkedin.com/in/shristi-tiwari-a4b604258\n\n📍 **Location:** Bhilai, Chhattisgarh, India\n\n🌟 Always open for new opportunities and collaborations!";
    }
    else if (lowerMessage.includes("education") || lowerMessage.includes("study") || lowerMessage.includes("college")) {
      response = "🎓 **Education:**\n\n**Master of Computer Applications (MCA)**\nShri Shankaracharya Professional University, Bhilai\nYear of Completion: 2025\n\n**Bachelor of Computer Applications (BCA)**\nHemchand Yadav Vishwavidyalay, Durg\nYear of Completion: 2023\n\n**Academic Performance:** Consistent with strong foundation in computer applications";
    }
    else if (lowerMessage.includes("certification") || lowerMessage.includes("certificate") || lowerMessage.includes("course")) {
      response = "📜 **Certifications:**\n\n✅ **Full-Stack Developer Internship Certificate** - Yashvitech IT Solution Pvt. Ltd.\n\n✅ **Python Internship Certificate** - Seed It Solution\n\n✅ **Cyber Security, Cloud Computing, Graphic Design & Web Design** - Avish Educom\n\nAll certifications demonstrate continuous learning and skill development.";
    }
    else if (lowerMessage.includes("hello") || lowerMessage.includes("hi") || lowerMessage.includes("hey")) {
      response = "Hello! 👋 I'm Shristi's AI assistant. I can tell you about her skills, projects, experience, education, certifications, or how to contact her. What would you like to know?";
    }
    else if (lowerMessage.includes("fresher") || lowerMessage.includes("about her")) {
      response = "🌟 **About Shristi Tiwari:**\n\nShristi is a motivated and detail-oriented fresher with a strong academic foundation in Computer Applications. She has hands-on internship experience as a Software Developer Intern at YashviTech IT Solution. She is proficient in building dynamic web applications using React.js and Django, with solid understanding of both frontend and backend development. Currently looking for full-time opportunities as a Software Developer!";
    }
    else if (lowerMessage.includes("strength") || lowerMessage.includes("weakness")) {
      response = "💪 **Strengths:**\n• Quick learner and adaptable\n• Strong problem-solving skills\n• Good team collaboration\n• Attention to detail\n• Time management\n\n🎯 Always working on improving and learning new technologies!";
    }
    else {
      response = "🤔 I'm here to help! You can ask me about:\n\n📌 **Technical Skills** - React, Django, Python, etc.\n📌 **Projects** - Samajik Portal, Dental Care, Creative Cube\n📌 **Experience** - Internship at YashviTech\n📌 **Education** - MCA, BCA details\n📌 **Certifications** - Courses completed\n📌 **Contact** - Email and LinkedIn\n\nWhat would you like to know about Shristi?";
    }
    
    setMessages(prev => [...prev, { text: response, isUser: false }]);
    setIsTyping(false);
  };

  const handleSend = async () => {
    if (!input.trim()) return;
    
    setMessages(prev => [...prev, { text: input, isUser: true }]);
    setInput('');
    await getAIResponse(input);
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter') {
      handleSend();
    }
  };

  const suggestedQuestions = [
    "What are her technical skills?",
    "Tell me about her projects",
    "Where did she intern?",
    "How can I contact her?",
    "What is her education?",
    "What certifications does she have?"
  ];

  return (
    <>
      {/* Chat Button */}
      <motion.button
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        onClick={() => setIsOpen(!isOpen)}
        className="fixed bottom-24 right-8 z-50 bg-gradient-to-r from-primary to-secondary p-4 rounded-full shadow-lg glow"
      >
        <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z" />
        </svg>
      </motion.button>

      {/* Chat Window */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 100, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 100, scale: 0.9 }}
            className="fixed bottom-36 right-8 w-96 h-[550px] bg-slate-800/95 backdrop-blur-xl rounded-2xl shadow-2xl border border-white/10 z-50 flex flex-col overflow-hidden"
          >
            {/* Header */}
            <div className="bg-gradient-to-r from-primary to-secondary p-4">
              <div className="flex justify-between items-center">
                <div>
                  <h3 className="font-bold text-white">🤖 AI Assistant</h3>
                  <p className="text-xs text-white/80">Powered by Advanced AI</p>
                </div>
                <button onClick={() => setIsOpen(false)} className="text-white hover:text-gray-200">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              </div>
            </div>

            {/* Messages */}
            <div className="flex-1 overflow-y-auto p-4 space-y-3">
              {messages.map((msg, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, x: msg.isUser ? 50 : -50 }}
                  animate={{ opacity: 1, x: 0 }}
                  className={`flex ${msg.isUser ? 'justify-end' : 'justify-start'}`}
                >
                  <div className={`max-w-[85%] p-3 rounded-2xl ${
                    msg.isUser 
                      ? 'bg-gradient-to-r from-primary to-secondary text-white' 
                      : 'bg-white/10 text-gray-200'
                  }`}>
                    {!msg.isUser && (
                      <div className="flex items-center gap-2 mb-1">
                        <div className="w-5 h-5 rounded-full bg-primary flex items-center justify-center">
                          <span className="text-white text-xs">🤖</span>
                        </div>
                        <span className="text-xs text-primary font-semibold">AI Assistant</span>
                      </div>
                    )}
                    <p className="text-sm whitespace-pre-wrap">{msg.text}</p>
                  </div>
                </motion.div>
              ))}
              {isTyping && (
                <div className="flex justify-start">
                  <div className="bg-white/10 p-3 rounded-2xl">
                    <div className="flex gap-1">
                      <span className="w-2 h-2 bg-primary rounded-full animate-bounce" style={{ animationDelay: '0s' }}></span>
                      <span className="w-2 h-2 bg-primary rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></span>
                      <span className="w-2 h-2 bg-primary rounded-full animate-bounce" style={{ animationDelay: '0.4s' }}></span>
                    </div>
                  </div>
                </div>
              )}
              <div ref={messagesEndRef} />
            </div>

            {/* Suggested Questions */}
            {messages.length === 1 && (
              <div className="px-4 pb-2">
                <p className="text-xs text-gray-400 mb-2">💡 Suggested questions:</p>
                <div className="flex flex-wrap gap-2">
                  {suggestedQuestions.map((q, idx) => (
                    <button
                      key={idx}
                      onClick={() => {
                        setInput(q);
                        setTimeout(() => handleSend(), 100);
                      }}
                      className="text-xs bg-white/5 hover:bg-white/10 text-primary px-2 py-1 rounded-full transition-colors"
                    >
                      {q}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Input */}
            <div className="p-4 border-t border-white/10">
              <div className="flex gap-2">
                <input
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyPress={handleKeyPress}
                  placeholder="Ask me anything about Shristi..."
                  className="flex-1 px-4 py-2 bg-white/5 rounded-xl border border-white/10 focus:border-primary focus:outline-none text-white text-sm"
                />
                <button
                  onClick={handleSend}
                  className="px-4 py-2 bg-gradient-to-r from-primary to-secondary rounded-xl hover:shadow-lg transition-all"
                >
                  <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
                  </svg>
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default AIChatbot;