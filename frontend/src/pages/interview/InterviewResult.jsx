import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FiCheckCircle, FiAlertCircle, FiArrowRight, FiRotateCcw } from 'react-icons/fi';
import { HiSparkles } from 'react-icons/hi2';
import { interviewAPI } from '../../api/api';
import toast from 'react-hot-toast';

const ScoreRing = ({ score }) => {
  const color = score >= 7 ? '#10b981' : score >= 5 ? '#f59e0b' : '#ef4444';
  const pct = (score / 10) * 100;
  return (
    <div className="relative w-36 h-36 mx-auto">
      <svg className="w-full h-full -rotate-90" viewBox="0 0 100 100">
        <circle cx="50" cy="50" r="40" fill="none" stroke="rgba(255,255,255,0.05)" strokeWidth="8" />
        <motion.circle
          cx="50" cy="50" r="40" fill="none" stroke={color} strokeWidth="8"
          strokeLinecap="round"
          strokeDasharray={`${2 * Math.PI * 40}`}
          initial={{ strokeDashoffset: 2 * Math.PI * 40 }}
          animate={{ strokeDashoffset: 2 * Math.PI * 40 * (1 - pct / 100) }}
          transition={{ duration: 1.5, ease: 'easeOut' }}
        />
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <span className="text-3xl font-bold text-white">{score}</span>
        <span className="text-slate-400 text-xs">/ 10</span>
      </div>
    </div>
  );
};

export default function InterviewResult() {
  const { id } = useParams();
  const [interview, setInterview] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    interviewAPI.getById(id)
      .then(({ data }) => setInterview(data.interview))
      .catch(() => toast.error('Failed to load results.'))
      .finally(() => setLoading(false));
  }, [id]);

  if (loading) return <div className="flex items-center justify-center h-64"><div className="w-10 h-10 border-2 border-primary-500 border-t-transparent rounded-full animate-spin" /></div>;
  if (!interview) return null;

  const getGrade = (score) => {
    if (score >= 8.5) return { label: 'Excellent', color: 'text-green-400', bg: 'bg-green-500/20' };
    if (score >= 7) return { label: 'Good', color: 'text-blue-400', bg: 'bg-blue-500/20' };
    if (score >= 5) return { label: 'Average', color: 'text-yellow-400', bg: 'bg-yellow-500/20' };
    return { label: 'Needs Improvement', color: 'text-red-400', bg: 'bg-red-500/20' };
  };

  const grade = getGrade(interview.overallScore);

  return (
    <div className="max-w-3xl mx-auto space-y-6">
      {/* Header */}
      <div className="text-center">
        <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ type: 'spring', delay: 0.2 }}
          className="w-16 h-16 bg-gradient-to-br from-primary-500 to-accent-500 rounded-2xl flex items-center justify-center text-white text-2xl mx-auto mb-4 shadow-glow-primary">
          <HiSparkles />
        </motion.div>
        <h1 className="page-title">Interview Complete!</h1>
        <p className="text-slate-400">{interview.jobRole} · {interview.experienceLevel}</p>
      </div>

      {/* Score Card */}
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }} className="card text-center">
        <ScoreRing score={interview.overallScore} />
        <div className={`inline-block mt-4 px-4 py-2 rounded-xl ${grade.bg}`}>
          <span className={`text-xl font-bold ${grade.color}`}>{grade.label}</span>
        </div>
        {interview.overallFeedback && (
          <p className="text-slate-300 mt-4 text-sm leading-relaxed max-w-xl mx-auto">{interview.overallFeedback}</p>
        )}
      </motion.div>

      {/* Strengths & Weaknesses */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.4 }} className="card">
          <h3 className="text-green-400 font-semibold mb-3 flex items-center gap-2"><FiCheckCircle /> Strengths</h3>
          <ul className="space-y-2">
            {(interview.strengths?.length > 0 ? interview.strengths : ['Complete the interview to see strengths']).map((s, i) => (
              <li key={i} className="text-slate-300 text-sm flex items-start gap-2">
                <span className="text-green-400 mt-0.5 flex-shrink-0">✓</span>{s}
              </li>
            ))}
          </ul>
        </motion.div>
        <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.4 }} className="card">
          <h3 className="text-red-400 font-semibold mb-3 flex items-center gap-2"><FiAlertCircle /> Areas to Improve</h3>
          <ul className="space-y-2">
            {(interview.weaknesses?.length > 0 ? interview.weaknesses : ['Complete all questions to see weaknesses']).map((w, i) => (
              <li key={i} className="text-slate-300 text-sm flex items-start gap-2">
                <span className="text-red-400 mt-0.5 flex-shrink-0">→</span>{w}
              </li>
            ))}
          </ul>
        </motion.div>
      </div>

      {/* Recommendations */}
      {interview.recommendations?.length > 0 && (
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5 }} className="card">
          <h3 className="text-primary-400 font-semibold mb-3 flex items-center gap-2"><HiSparkles /> AI Recommendations</h3>
          <ul className="space-y-2">
            {interview.recommendations.map((r, i) => (
              <li key={i} className="text-slate-300 text-sm flex items-start gap-2">
                <span className="text-primary-400 mt-0.5 flex-shrink-0">{i + 1}.</span>{r}
              </li>
            ))}
          </ul>
        </motion.div>
      )}

      {/* Q&A Review */}
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.6 }} className="card">
        <h3 className="text-white font-semibold mb-4">Question-by-Question Review</h3>
        <div className="space-y-3">
          {interview.questions.map((q, i) => (
            <div key={i} className="p-3 rounded-xl bg-white/3">
              <div className="flex items-start justify-between gap-4">
                <div className="flex-1 min-w-0">
                  <p className="text-slate-300 text-sm font-medium">Q{i + 1}: {q.question}</p>
                  {q.feedback && <p className="text-slate-500 text-xs mt-1">{q.feedback}</p>}
                </div>
                <span className={`text-lg font-bold flex-shrink-0 ${q.score >= 7 ? 'text-green-400' : q.score >= 5 ? 'text-yellow-400' : 'text-red-400'}`}>
                  {q.score || '—'}/10
                </span>
              </div>
            </div>
          ))}
        </div>
      </motion.div>

      {/* Actions */}
      <div className="flex flex-col sm:flex-row gap-3">
        <Link to="/interview" className="btn-primary flex-1 justify-center">
          <FiRotateCcw /> Practice Again
        </Link>
        <Link to="/dashboard" className="btn-secondary flex-1 justify-center">
          View Dashboard <FiArrowRight />
        </Link>
      </div>
    </div>
  );
}
