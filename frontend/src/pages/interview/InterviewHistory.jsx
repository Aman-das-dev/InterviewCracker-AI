import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FiClock, FiEye, FiMic } from 'react-icons/fi';
import { interviewAPI } from '../../api/api';
import toast from 'react-hot-toast';

export default function InterviewHistory() {
  const [interviews, setInterviews] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    interviewAPI.getHistory({ limit: 20 })
      .then(({ data }) => setInterviews(data.interviews))
      .catch(() => toast.error('Failed to load history.'))
      .finally(() => setLoading(false));
  }, []);

  const getScoreColor = (score) => {
    if (score >= 8) return 'text-green-400';
    if (score >= 6) return 'text-blue-400';
    if (score >= 4) return 'text-yellow-400';
    return 'text-red-400';
  };

  if (loading) return <div className="flex items-center justify-center h-64"><div className="w-10 h-10 border-2 border-primary-500 border-t-transparent rounded-full animate-spin" /></div>;

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="page-title">Interview History</h1>
          <p className="text-slate-400">{interviews.length} interviews recorded</p>
        </div>
        <Link to="/interview" className="btn-primary"><FiMic /> New Interview</Link>
      </div>

      {interviews.length === 0 ? (
        <div className="card text-center py-16">
          <FiClock className="text-5xl text-slate-600 mx-auto mb-4" />
          <h2 className="text-white text-xl font-semibold mb-2">No interviews yet</h2>
          <p className="text-slate-400 mb-6">Start your first AI mock interview to track your progress.</p>
          <Link to="/interview" className="btn-primary">Start Interview</Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-4">
          {interviews.map((iv, i) => (
            <motion.div key={iv._id} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.05 }}
              className="card flex items-center justify-between gap-4 hover:border-primary-500/20 transition-all">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-primary-500/15 rounded-xl flex items-center justify-center text-primary-400 text-xl flex-shrink-0"><FiMic /></div>
                <div>
                  <h3 className="text-white font-semibold">{iv.jobRole}</h3>
                  <p className="text-slate-500 text-sm capitalize">{iv.experienceLevel} · {iv.questions?.length || 0} questions</p>
                  <p className="text-slate-600 text-xs">{new Date(iv.createdAt).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })}</p>
                </div>
              </div>
              <div className="flex items-center gap-4">
                <div className="text-right">
                  <div className={`text-2xl font-bold ${getScoreColor(iv.overallScore)}`}>{iv.overallScore || '—'}</div>
                  <div className="text-slate-500 text-xs">/10</div>
                </div>
                <span className={`badge ${iv.status === 'completed' ? 'badge-success' : 'badge-warning'}`}>{iv.status}</span>
                <Link to={`/interview/result/${iv._id}`} className="btn-icon text-primary-400"><FiEye /></Link>
              </div>
            </motion.div>
          ))}
        </div>
      )}
    </div>
  );
}
