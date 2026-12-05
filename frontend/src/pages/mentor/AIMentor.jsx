import { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FiSend, FiTrash2 } from 'react-icons/fi';
import { HiSparkles } from 'react-icons/hi2';
import { mentorAPI } from '../../api/api';
import { useAuth } from '../../context/AuthContext';
import toast from 'react-hot-toast';

const suggestions = [
  'Create a 3-month learning roadmap for React developer',
  'How should I negotiate my salary?',
  'What are the most important DSA topics for FAANG?',
  'Help me improve my resume summary',
  'How to crack Amazon Leadership Principles?',
];

export default function AIMentor() {
  const { user } = useAuth();
  const [messages, setMessages] = useState([
    { role: 'assistant', content: `Hi ${user?.name?.split(' ')[0] || 'there'}! 👋 I'm Alex, your AI career mentor. I'm here to help with career guidance, interview strategies, learning roadmaps, and more. What would you like to know?`, ts: new Date() }
  ]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const bottomRef = useRef(null);

  useEffect(() => { bottomRef.current?.scrollIntoView({ behavior: 'smooth' }); }, [messages]);

  const sendMessage = async (text) => {
    const msg = (text || input).trim();
    if (!msg) return;
    const userMsg = { role: 'user', content: msg, ts: new Date() };
    setMessages(prev => [...prev, userMsg]);
    setInput('');
    setLoading(true);
    try {
      const history = messages.slice(-6).map(m => ({ role: m.role, content: m.content }));
      const { data } = await mentorAPI.chat({ message: msg, history });
      setMessages(prev => [...prev, { role: 'assistant', content: data.response, ts: new Date() }]);
    } catch (err) {
      toast.error('Failed to get a response. Please try again.');
      setMessages(prev => [...prev, { role: 'assistant', content: 'Sorry, I had trouble responding. Please try again in a moment.', ts: new Date() }]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-3xl mx-auto flex flex-col h-[calc(100vh-8rem)]">
      {/* Header */}
      <div className="flex items-center justify-between mb-4">
        <div>
          <h1 className="page-title">AI Career Mentor</h1>
          <p className="text-slate-400 text-sm">Ask Alex anything about your career</p>
        </div>
        <button onClick={() => setMessages([{ role: 'assistant', content: `Hi again! How can I help you today?`, ts: new Date() }])} className="btn-icon text-slate-400 hover:text-red-400" title="Clear chat">
          <FiTrash2 />
        </button>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto space-y-4 pb-4 pr-1">
        {/* Suggestions (show only if just 1 message) */}
        {messages.length === 1 && (
          <div className="space-y-2">
            <p className="text-slate-500 text-xs">Try asking:</p>
            {suggestions.map((s, i) => (
              <button key={i} onClick={() => sendMessage(s)} className="block w-full text-left px-4 py-3 glass rounded-xl text-slate-300 text-sm hover:text-primary-300 hover:border-primary-500/20 border border-white/5 transition-all">
                💡 {s}
              </button>
            ))}
          </div>
        )}

        <AnimatePresence>
          {messages.map((msg, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className={`flex gap-3 ${msg.role === 'user' ? 'flex-row-reverse' : ''}`}
            >
              {/* Avatar */}
              <div className={`w-8 h-8 rounded-xl flex items-center justify-center flex-shrink-0 text-white text-sm font-bold ${msg.role === 'assistant' ? 'bg-gradient-to-br from-primary-500 to-accent-500 shadow-glow-primary' : 'bg-gradient-to-br from-slate-600 to-slate-700'}`}>
                {msg.role === 'assistant' ? <HiSparkles /> : user?.name?.[0]}
              </div>
              {/* Bubble */}
              <div className={`max-w-[80%] px-4 py-3 rounded-2xl text-sm leading-relaxed ${msg.role === 'assistant' ? 'glass text-slate-200 rounded-tl-none' : 'bg-primary-600 text-white rounded-tr-none'}`}>
                {msg.content}
              </div>
            </motion.div>
          ))}
        </AnimatePresence>

        {loading && (
          <div className="flex gap-3">
            <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-primary-500 to-accent-500 flex items-center justify-center flex-shrink-0">
              <HiSparkles className="text-white text-sm" />
            </div>
            <div className="glass px-4 py-3 rounded-2xl rounded-tl-none flex items-center gap-2">
              <div className="flex gap-1">
                {[0, 1, 2].map(i => <div key={i} className="w-2 h-2 bg-primary-400 rounded-full animate-bounce" style={{ animationDelay: `${i * 0.15}s` }} />)}
              </div>
              <span className="text-slate-400 text-xs">Alex is thinking...</span>
            </div>
          </div>
        )}
        <div ref={bottomRef} />
      </div>

      {/* Input */}
      <div className="glass-strong rounded-2xl border border-white/10 p-2 flex gap-2">
        <input
          id="mentor-input"
          type="text"
          value={input}
          onChange={e => setInput(e.target.value)}
          onKeyDown={e => e.key === 'Enter' && !e.shiftKey && sendMessage()}
          className="flex-1 bg-transparent outline-none text-slate-100 placeholder-slate-500 px-3 py-2 text-sm"
          placeholder="Ask Alex about your career..."
          disabled={loading}
        />
        <button
          id="mentor-send-btn"
          onClick={() => sendMessage()}
          disabled={loading || !input.trim()}
          className="btn-primary px-4 py-2 text-sm disabled:opacity-40"
        >
          <FiSend />
        </button>
      </div>
    </div>
  );
}
