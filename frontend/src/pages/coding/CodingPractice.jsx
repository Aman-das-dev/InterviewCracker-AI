import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FiCode, FiFilter } from 'react-icons/fi';
import { codingAPI } from '../../api/api';
import toast from 'react-hot-toast';

const diffBadge = { Easy: 'badge-success', Medium: 'badge-warning', Hard: 'badge-danger' };

export default function CodingPractice() {
  const [questions, setQuestions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [difficulty, setDifficulty] = useState('');
  const [category, setCategory] = useState('');

  useEffect(() => {
    codingAPI.getQuestions({ difficulty, category })
      .then(({ data }) => setQuestions(data.questions))
      .catch(() => toast.error('Failed to load questions.'))
      .finally(() => setLoading(false));
  }, [difficulty, category]);

  const categories = ['', 'Arrays', 'Strings', 'Trees', 'Graphs', 'DP', 'Sorting', 'Searching', 'Math'];

  if (loading) return <div className="flex items-center justify-center h-64"><div className="w-10 h-10 border-2 border-primary-500 border-t-transparent rounded-full animate-spin" /></div>;

  return (
    <div className="space-y-6">
      <div>
        <h1 className="page-title">Coding Practice</h1>
        <p className="text-slate-400">Sharpen your coding skills with real interview problems.</p>
      </div>

      {/* Filters */}
      <div className="flex flex-wrap gap-3">
        <select value={difficulty} onChange={e => setDifficulty(e.target.value)} className="input w-auto" id="difficulty-filter">
          <option value="">All Difficulties</option>
          <option value="Easy">Easy</option>
          <option value="Medium">Medium</option>
          <option value="Hard">Hard</option>
        </select>
        <select value={category} onChange={e => setCategory(e.target.value)} className="input w-auto" id="category-filter">
          <option value="">All Categories</option>
          {categories.filter(Boolean).map(c => <option key={c} value={c}>{c}</option>)}
        </select>
      </div>

      {/* Question List */}
      <div className="space-y-3">
        {questions.length === 0 ? (
          <div className="text-center py-16 text-slate-500">
            <FiCode className="text-5xl mx-auto mb-4" />
            <p>No questions found. Try different filters or check that the database is seeded.</p>
          </div>
        ) : (
          questions.map((q, i) => (
            <motion.div key={q._id} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.04 }}
              className="card flex items-center justify-between gap-4 hover:border-primary-500/20 transition-all">
              <div className="flex items-center gap-4 min-w-0">
                <div className="w-10 h-10 bg-primary-500/10 rounded-xl flex items-center justify-center text-primary-400 font-bold text-sm flex-shrink-0">{i + 1}</div>
                <div className="min-w-0">
                  <h3 className="text-white font-medium truncate">{q.title}</h3>
                  <div className="flex items-center gap-2 mt-1 flex-wrap">
                    <span className={`badge ${diffBadge[q.difficulty] || 'badge-primary'} text-xs`}>{q.difficulty}</span>
                    <span className="text-slate-500 text-xs">{q.category}</span>
                    {q.companies?.slice(0, 2).map(c => <span key={c} className="text-xs text-slate-600">{c}</span>)}
                  </div>
                </div>
              </div>
              <Link to={`/coding/${q._id}`} className="btn-secondary text-xs px-4 py-2 flex-shrink-0">Solve</Link>
            </motion.div>
          ))
        )}
      </div>
    </div>
  );
}
