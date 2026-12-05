/**
 * Landing Page - Hero, Features, How It Works, Testimonials, Pricing, FAQ, Footer
 */

import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  FiMic, FiFileText, FiBook, FiCode, FiMessageSquare, FiTrendingUp,
  FiCheckCircle, FiStar, FiArrowRight, FiChevronDown, FiZap
} from 'react-icons/fi';
import { HiSparkles, HiOutlineBoltSlash } from 'react-icons/hi2';

// Animation variants
const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: (i = 0) => ({ opacity: 1, y: 0, transition: { delay: i * 0.1, duration: 0.6, ease: 'easeOut' } }),
};

const features = [
  { icon: FiMic, title: 'AI Mock Interviews', desc: 'Get personalized interview questions based on your role, experience, and skills. Practice with realistic scenarios.', color: 'from-primary-500 to-primary-600', glow: 'shadow-glow-primary' },
  { icon: FiFileText, title: 'Resume Analyzer', desc: 'Upload your resume and get instant ATS score, keyword analysis, and actionable improvement suggestions.', color: 'from-accent-500 to-accent-600', glow: 'shadow-glow-accent' },
  { icon: FiBook, title: 'Company Prep', desc: 'Prepare specifically for TCS, Infosys, Amazon, Google, and more with curated questions and insider tips.', color: 'from-blue-500 to-blue-600', glow: 'shadow-blue-500/30' },
  { icon: FiCode, title: 'Coding Practice', desc: 'Solve real interview coding problems with a built-in editor. Track your progress across difficulty levels.', color: 'from-green-500 to-emerald-600', glow: 'shadow-green-500/30' },
  { icon: FiMessageSquare, title: 'AI Career Mentor', desc: 'Chat with your personal AI mentor for career guidance, roadmaps, salary insights, and interview strategies.', color: 'from-orange-500 to-amber-600', glow: 'shadow-orange-500/30' },
  { icon: FiTrendingUp, title: 'Progress Analytics', desc: 'Track your improvement over time with detailed score analytics, skill gap analysis, and performance trends.', color: 'from-pink-500 to-rose-600', glow: 'shadow-pink-500/30' },
];

const steps = [
  { num: '01', title: 'Create Your Account', desc: 'Sign up for free and set up your profile with your target role and experience level.' },
  { num: '02', title: 'Practice Mock Interview', desc: 'Start an AI-generated interview session tailored to your skills and job requirements.' },
  { num: '03', title: 'Get Instant AI Feedback', desc: 'Receive detailed scores, strengths, weaknesses, and improvement suggestions for every answer.' },
  { num: '04', title: 'Track & Improve', desc: 'Monitor your progress through the dashboard and target your weak areas systematically.' },
];

const testimonials = [
  { name: 'Priya Sharma', role: 'SDE at Amazon', score: '9.2/10', text: 'InterviewCracker AI helped me prepare specifically for Amazon LP questions. Got my dream offer in just 3 weeks of practice!', avatar: 'PS' },
  { name: 'Rahul Verma', role: 'Fresher at TCS', score: '8.7/10', text: 'The resume analyzer spotted 12 missing keywords in my resume. After fixing them, my interview calls tripled!', avatar: 'RV' },
  { name: 'Sneha Patel', role: 'Full Stack Dev at Wipro', score: '8.1/10', text: 'The AI mentor gave me a perfect 6-month learning roadmap. I followed it and cracked my first IT job!', avatar: 'SP' },
  { name: 'Arjun Nair', role: 'DSA Engineer at Google', score: '9.8/10', text: 'The coding practice section has the best quality problems. The AI feedback on my solutions was incredibly detailed.', avatar: 'AN' },
];

const plans = [
  { name: 'Free', price: '₹0', period: 'forever', features: ['5 Mock Interviews/month', 'Basic Resume Analysis', 'Company Q&A Access', 'Coding Practice (20 problems)'], cta: 'Get Started Free', highlight: false },
  { name: 'Pro', price: '₹499', period: '/month', features: ['Unlimited Mock Interviews', 'Advanced ATS Resume Analysis', 'Full Company Prep Library', 'Unlimited Coding Practice', 'AI Career Mentor Chat', 'Detailed Performance Analytics', 'Priority AI Responses'], cta: 'Start Pro Trial', highlight: true },
  { name: 'Enterprise', price: 'Custom', period: '', features: ['Everything in Pro', 'Team Management', 'Custom Question Banks', 'Bulk Interview Reports', 'Dedicated Support', 'API Access'], cta: 'Contact Us', highlight: false },
];

const faqs = [
  { q: 'How does the AI interview work?', a: 'Our AI analyzes your job role, experience level, and skills to generate a personalized set of technical, behavioral, and HR questions. You answer one question at a time, and the AI evaluates your response in real-time.' },
  { q: 'How accurate is the ATS Resume Score?', a: 'Our ATS analyzer uses Google Gemini AI to evaluate your resume against industry-standard ATS systems. It checks keyword density, formatting signals, and skill alignment against your target role.' },
  { q: 'Can I practice for specific companies?', a: 'Yes! We have curated preparation paths for TCS, Infosys, Wipro, Cognizant, Accenture, Capgemini, Amazon, Microsoft, and Google — each with real interview questions and insider tips.' },
  { q: 'Is my data secure?', a: 'Absolutely. We use JWT authentication, encrypted connections, and your resumes are stored securely. We never share your data with third parties.' },
  { q: 'Do I need coding experience to use the platform?', a: 'No! The platform adapts to all levels — from freshers applying to service companies to senior engineers targeting FAANG. You select your experience level and the AI adjusts accordingly.' },
];

export default function LandingPage() {
  const [openFaq, setOpenFaq] = useState(null);

  return (
    <div className="min-h-screen bg-dark-950 animated-gradient">
      {/* ── Navbar ─────────────────────────────────────────────────────────── */}
      <nav className="fixed top-0 left-0 right-0 z-50 glass border-b border-white/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <Link to="/" className="flex items-center gap-2.5">
            <div className="w-8 h-8 bg-gradient-to-br from-primary-500 to-accent-500 rounded-xl flex items-center justify-center shadow-glow-primary">
              <HiSparkles className="text-white text-sm" />
            </div>
            <span className="font-display font-bold text-white">InterviewCracker AI</span>
          </Link>
          <div className="hidden md:flex items-center gap-6 text-sm text-slate-400">
            <a href="#features" className="hover:text-white transition-colors">Features</a>
            <a href="#how-it-works" className="hover:text-white transition-colors">How It Works</a>
            <a href="#pricing" className="hover:text-white transition-colors">Pricing</a>
            <a href="#faq" className="hover:text-white transition-colors">FAQ</a>
          </div>
          <div className="flex items-center gap-3">
            <Link to="/login" className="btn-secondary text-sm px-4 py-2">Login</Link>
            <Link to="/register" className="btn-primary text-sm px-4 py-2">Get Started</Link>
          </div>
        </div>
      </nav>

      {/* ── Hero ──────────────────────────────────────────────────────────── */}
      <section className="pt-32 pb-20 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
        {/* Ambient glow orbs */}
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary-600/20 rounded-full blur-3xl pointer-events-none animate-pulse-slow" />
        <div className="absolute top-1/3 right-1/4 w-80 h-80 bg-accent-600/15 rounded-full blur-3xl pointer-events-none animate-pulse-slow" style={{ animationDelay: '1s' }} />

        <div className="max-w-5xl mx-auto text-center relative">
          <motion.div initial="hidden" animate="visible" variants={fadeUp} className="inline-flex items-center gap-2 px-4 py-2 glass border border-primary-500/30 rounded-full text-primary-300 text-sm font-medium mb-8">
            <FiZap className="text-primary-400" />
            Powered by Google Gemini AI
          </motion.div>

          <motion.h1
            initial="hidden" animate="visible" custom={1} variants={fadeUp}
            className="font-display text-5xl sm:text-6xl lg:text-7xl font-extrabold text-white leading-tight mb-6"
          >
            Crack Your Dream
            <span className="gradient-text block">Interview with AI</span>
          </motion.h1>

          <motion.p
            initial="hidden" animate="visible" custom={2} variants={fadeUp}
            className="text-lg sm:text-xl text-slate-400 max-w-2xl mx-auto mb-10 leading-relaxed"
          >
            Practice AI mock interviews, analyze your resume, prepare for specific companies, and get personalized career guidance — all in one platform.
          </motion.p>

          <motion.div initial="hidden" animate="visible" custom={3} variants={fadeUp} className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/register" className="btn-primary text-base px-8 py-4 shadow-glow-primary">
              Start Practicing Free <FiArrowRight />
            </Link>
            <Link to="/login" className="btn-secondary text-base px-8 py-4">
              View Demo
            </Link>
          </motion.div>

          <motion.div initial="hidden" animate="visible" custom={4} variants={fadeUp} className="mt-16 flex items-center justify-center gap-8 text-sm text-slate-500">
            {[['10K+', 'Users'], ['50K+', 'Mock Interviews'], ['95%', 'Success Rate'], ['4.9★', 'Rating']].map(([val, label]) => (
              <div key={label} className="text-center">
                <div className="text-2xl font-bold gradient-text-primary">{val}</div>
                <div>{label}</div>
              </div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ── Features ──────────────────────────────────────────────────────── */}
      <section id="features" className="section">
        <div className="container-custom">
          <div className="text-center mb-16">
            <h2 className="font-display text-4xl font-bold text-white mb-4">Everything You Need to <span className="gradient-text">Succeed</span></h2>
            <p className="text-slate-400 text-lg max-w-xl mx-auto">AI-powered tools designed to help you prepare smarter, not harder.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map((f, i) => (
              <motion.div
                key={f.title}
                initial="hidden" whileInView="visible" custom={i} variants={fadeUp} viewport={{ once: true }}
                className="card-hover group"
              >
                <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${f.color} shadow-lg ${f.glow} flex items-center justify-center text-white text-xl mb-4 group-hover:scale-110 transition-transform duration-300`}>
                  <f.icon />
                </div>
                <h3 className="text-lg font-semibold text-white mb-2">{f.title}</h3>
                <p className="text-slate-400 text-sm leading-relaxed">{f.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── How It Works ──────────────────────────────────────────────────── */}
      <section id="how-it-works" className="section">
        <div className="container-custom">
          <div className="text-center mb-16">
            <h2 className="font-display text-4xl font-bold text-white mb-4">How It <span className="gradient-text">Works</span></h2>
            <p className="text-slate-400 text-lg">Get interview-ready in 4 simple steps</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {steps.map((step, i) => (
              <motion.div
                key={step.num}
                initial="hidden" whileInView="visible" custom={i} variants={fadeUp} viewport={{ once: true }}
                className="relative card text-center"
              >
                <div className="text-5xl font-display font-extrabold gradient-text opacity-30 mb-4">{step.num}</div>
                <h3 className="text-white font-semibold mb-2">{step.title}</h3>
                <p className="text-slate-400 text-sm">{step.desc}</p>
                {i < steps.length - 1 && (
                  <div className="hidden lg:block absolute top-1/2 -right-3 text-primary-500 text-xl">→</div>
                )}
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Testimonials ──────────────────────────────────────────────────── */}
      <section className="section">
        <div className="container-custom">
          <div className="text-center mb-16">
            <h2 className="font-display text-4xl font-bold text-white mb-4">Success <span className="gradient-text">Stories</span></h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {testimonials.map((t, i) => (
              <motion.div key={t.name} initial="hidden" whileInView="visible" custom={i} variants={fadeUp} viewport={{ once: true }} className="card">
                <div className="flex items-start gap-4 mb-4">
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-primary-500 to-accent-500 flex items-center justify-center text-white font-bold text-sm flex-shrink-0">
                    {t.avatar}
                  </div>
                  <div>
                    <div className="text-white font-semibold">{t.name}</div>
                    <div className="text-slate-400 text-sm">{t.role}</div>
                    <div className="text-primary-400 text-sm font-medium">Avg Score: {t.score}</div>
                  </div>
                </div>
                <div className="flex gap-0.5 mb-3">
                  {[...Array(5)].map((_, idx) => <FiStar key={idx} className="text-amber-400 fill-amber-400 text-sm" />)}
                </div>
                <p className="text-slate-300 text-sm leading-relaxed italic">"{t.text}"</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Pricing ───────────────────────────────────────────────────────── */}
      <section id="pricing" className="section">
        <div className="container-custom">
          <div className="text-center mb-16">
            <h2 className="font-display text-4xl font-bold text-white mb-4">Simple <span className="gradient-text">Pricing</span></h2>
            <p className="text-slate-400 text-lg">No credit card required to get started</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto">
            {plans.map((plan, i) => (
              <motion.div
                key={plan.name}
                initial="hidden" whileInView="visible" custom={i} variants={fadeUp} viewport={{ once: true }}
                className={`card relative ${plan.highlight ? 'border-primary-500/50 shadow-glow-primary' : ''}`}
              >
                {plan.highlight && (
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2 badge-primary text-xs px-3 py-1">Most Popular</div>
                )}
                <div className="text-center mb-6">
                  <div className="text-slate-400 text-sm mb-1">{plan.name}</div>
                  <div className="flex items-end justify-center gap-1">
                    <span className="text-4xl font-display font-bold text-white">{plan.price}</span>
                    <span className="text-slate-400 mb-1">{plan.period}</span>
                  </div>
                </div>
                <ul className="space-y-3 mb-8">
                  {plan.features.map(f => (
                    <li key={f} className="flex items-center gap-2 text-sm text-slate-300">
                      <FiCheckCircle className="text-green-400 flex-shrink-0" />
                      {f}
                    </li>
                  ))}
                </ul>
                <Link to="/register" className={plan.highlight ? 'btn-primary w-full justify-center' : 'btn-secondary w-full justify-center'}>
                  {plan.cta}
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── FAQ ───────────────────────────────────────────────────────────── */}
      <section id="faq" className="section">
        <div className="container-custom max-w-3xl">
          <div className="text-center mb-16">
            <h2 className="font-display text-4xl font-bold text-white mb-4">Frequently Asked <span className="gradient-text">Questions</span></h2>
          </div>
          <div className="space-y-3">
            {faqs.map((faq, i) => (
              <div key={i} className="card cursor-pointer" onClick={() => setOpenFaq(openFaq === i ? null : i)}>
                <div className="flex items-center justify-between">
                  <h3 className="text-white font-medium pr-4">{faq.q}</h3>
                  <FiChevronDown className={`flex-shrink-0 text-primary-400 transition-transform duration-300 ${openFaq === i ? 'rotate-180' : ''}`} />
                </div>
                {openFaq === i && (
                  <motion.p
                    initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }}
                    className="mt-3 text-slate-400 text-sm leading-relaxed"
                  >
                    {faq.a}
                  </motion.p>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA ───────────────────────────────────────────────────────────── */}
      <section className="section">
        <div className="container-custom">
          <div className="card text-center max-w-3xl mx-auto py-16 border-primary-500/20">
            <div className="w-16 h-16 bg-gradient-to-br from-primary-500 to-accent-500 rounded-2xl flex items-center justify-center text-white text-2xl mx-auto mb-6 shadow-glow-primary animate-float">
              <HiSparkles />
            </div>
            <h2 className="font-display text-4xl font-bold text-white mb-4">Ready to <span className="gradient-text">Crack It?</span></h2>
            <p className="text-slate-400 mb-8 text-lg">Join 10,000+ candidates who landed their dream jobs using InterviewCracker AI.</p>
            <Link to="/register" className="btn-primary text-lg px-10 py-4 shadow-glow-primary">
              Start Free Today <FiArrowRight />
            </Link>
          </div>
        </div>
      </section>

      {/* ── Footer ────────────────────────────────────────────────────────── */}
      <footer className="border-t border-white/5 py-12 px-4">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <div className="w-7 h-7 bg-gradient-to-br from-primary-500 to-accent-500 rounded-lg flex items-center justify-center">
              <HiSparkles className="text-white text-xs" />
            </div>
            <span className="text-white font-semibold">InterviewCracker AI</span>
          </div>
          <p className="text-slate-500 text-sm">© 2025 InterviewCracker AI. All rights reserved.</p>
          <div className="flex gap-4 text-sm text-slate-500">
            <a href="#" className="hover:text-white transition-colors">Privacy</a>
            <a href="#" className="hover:text-white transition-colors">Terms</a>
            <a href="#" className="hover:text-white transition-colors">Contact</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
