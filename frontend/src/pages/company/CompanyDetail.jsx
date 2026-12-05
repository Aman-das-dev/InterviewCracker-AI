import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FiArrowLeft, FiCheckCircle, FiList, FiHelpCircle } from 'react-icons/fi';
import { companyAPI } from '../../api/api';
import toast from 'react-hot-toast';

const tabs = ['Overview', 'Process', 'Questions', 'Tips'];

export default function CompanyDetail() {
  const { slug } = useParams();
  const [company, setCompany] = useState(null);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('Overview');

  useEffect(() => {
    companyAPI.getBySlug(slug)
      .then(({ data }) => setCompany(data.company))
      .catch(() => toast.error('Company not found.'))
      .finally(() => setLoading(false));
  }, [slug]);

  if (loading) return <div className="flex items-center justify-center h-64"><div className="w-10 h-10 border-2 border-primary-500 border-t-transparent rounded-full animate-spin" /></div>;
  if (!company) return <div className="text-center text-slate-400 mt-20"><p>Company not found.</p><Link to="/companies" className="text-primary-400 mt-4 inline-block">← Back</Link></div>;

  const diffBadge = { Easy: 'badge-success', Medium: 'badge-warning', Hard: 'badge-danger', 'Very Hard': 'badge-danger' };

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      {/* Back */}
      <Link to="/companies" className="flex items-center gap-2 text-slate-400 hover:text-white text-sm transition-colors">
        <FiArrowLeft /> Back to Companies
      </Link>

      {/* Header */}
      <div className="card">
        <div className="flex items-start gap-6">
          <div className="w-16 h-16 bg-gradient-to-br from-primary-500/20 to-accent-500/20 rounded-2xl flex items-center justify-center text-3xl font-bold text-white border border-white/10 flex-shrink-0">
            {company.name[0]}
          </div>
          <div className="flex-1">
            <div className="flex items-center gap-3 mb-1 flex-wrap">
              <h1 className="text-2xl font-bold text-white">{company.name}</h1>
              <span className={`badge ${diffBadge[company.difficulty] || 'badge-primary'}`}>{company.difficulty}</span>
              <span className="badge bg-blue-500/20 text-blue-300 border border-blue-500/30">{company.category}</span>
            </div>
            <p className="text-slate-400 text-sm mb-3">{company.description}</p>
            {company.avgPackage && <p className="text-primary-400 text-sm font-medium">💰 Average Package: {company.avgPackage}</p>}
            {company.requiredSkills?.length > 0 && (
              <div className="flex flex-wrap gap-2 mt-3">
                {company.requiredSkills.map(s => <span key={s} className="badge-primary text-xs">{s}</span>)}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex gap-1 glass-strong rounded-xl p-1">
        {tabs.map(tab => (
          <button key={tab} onClick={() => setActiveTab(tab)}
            className={`flex-1 py-2.5 text-sm font-medium rounded-lg transition-all ${activeTab === tab ? 'bg-primary-500/20 text-primary-300' : 'text-slate-400 hover:text-slate-200'}`}>
            {tab}
          </button>
        ))}
      </div>

      {/* Tab Content */}
      <motion.div key={activeTab} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="space-y-4">
        {activeTab === 'Overview' && (
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="card text-center"><div className="text-3xl font-bold text-primary-400">{company.questions?.length || 0}</div><div className="text-slate-400 text-sm mt-1">Sample Questions</div></div>
            <div className="card text-center"><div className="text-3xl font-bold text-green-400">{company.process?.length || 0}</div><div className="text-slate-400 text-sm mt-1">Interview Rounds</div></div>
            <div className="card text-center"><div className="text-3xl font-bold text-amber-400">{company.tips?.length || 0}</div><div className="text-slate-400 text-sm mt-1">Preparation Tips</div></div>
          </div>
        )}

        {activeTab === 'Process' && (
          <div className="space-y-4">
            {(company.process || []).map((step, i) => (
              <div key={i} className="card flex gap-4">
                <div className="w-10 h-10 bg-primary-500/20 rounded-xl flex items-center justify-center text-primary-400 font-bold flex-shrink-0">{step.step}</div>
                <div>
                  <h3 className="text-white font-semibold">{step.title}</h3>
                  <p className="text-slate-400 text-sm mt-1">{step.description}</p>
                  {step.duration && <p className="text-primary-400 text-xs mt-1">⏱ {step.duration}</p>}
                </div>
              </div>
            ))}
          </div>
        )}

        {activeTab === 'Questions' && (
          <div className="space-y-3">
            {(company.questions || []).map((q, i) => (
              <details key={i} className="card group">
                <summary className="flex items-start gap-3 cursor-pointer list-none">
                  <FiHelpCircle className="text-primary-400 mt-0.5 flex-shrink-0" />
                  <span className="text-white text-sm font-medium">{q.question}</span>
                </summary>
                {q.answer && (
                  <div className="mt-3 pt-3 border-t border-white/5 text-slate-300 text-sm leading-relaxed pl-7">{q.answer}</div>
                )}
              </details>
            ))}
          </div>
        )}

        {activeTab === 'Tips' && (
          <div className="card">
            <h2 className="text-white font-semibold mb-4 flex items-center gap-2"><FiCheckCircle className="text-green-400" /> Preparation Tips</h2>
            <ul className="space-y-3">
              {(company.tips || []).map((tip, i) => (
                <li key={i} className="flex items-start gap-3 text-slate-300 text-sm">
                  <span className="w-6 h-6 bg-primary-500/20 rounded-lg flex items-center justify-center text-primary-400 text-xs flex-shrink-0 mt-0.5">{i + 1}</span>
                  {tip}
                </li>
              ))}
            </ul>
          </div>
        )}
      </motion.div>

      {/* CTA */}
      <div className="card text-center">
        <p className="text-slate-300 mb-4">Ready to practice for <span className="text-primary-300 font-semibold">{company.name}</span>?</p>
        <Link to="/interview" className="btn-primary">Start Mock Interview</Link>
      </div>
    </div>
  );
}
