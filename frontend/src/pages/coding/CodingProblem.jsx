import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FiArrowLeft, FiPlay } from 'react-icons/fi';
import { codingAPI } from '../../api/api';
import toast from 'react-hot-toast';

const diffBadge = { Easy: 'badge-success', Medium: 'badge-warning', Hard: 'badge-danger' };
const languages = ['javascript', 'python', 'java'];

export default function CodingProblem() {
  const { id } = useParams();
  const [question, setQuestion] = useState(null);
  const [loading, setLoading] = useState(true);
  const [lang, setLang] = useState('javascript');
  const [code, setCode] = useState('');
  const [executing, setExecuting] = useState(false);
  const [output, setOutput] = useState(null);

  useEffect(() => {
    codingAPI.getById(id)
      .then(({ data }) => {
        setQuestion(data.question);
        setCode(data.question.starterCode?.[lang] || '// Write your solution here');
      })
      .catch(() => toast.error('Question not found.'))
      .finally(() => setLoading(false));
  }, [id]);

  const handleLangChange = (l) => {
    setLang(l);
    setCode(question?.starterCode?.[l] || '// Write your solution here');
    setOutput(null);
  };

  const handleRunCode = async () => {
    if (!code.trim()) return toast.error('Code cannot be empty');
    setExecuting(true);
    setOutput(null);
    try {
      const { data } = await codingAPI.execute({
        language: lang,
        sourceCode: code,
        stdin: question?.sampleInput || ''
      });
      setOutput(data.run);
    } catch (error) {
      toast.error(error.response?.data?.message || 'Execution failed');
      setOutput({ stderr: error.response?.data?.message || 'Execution engine error. Please try again.' });
    } finally {
      setExecuting(false);
    }
  };

  if (loading) return <div className="flex items-center justify-center h-64"><div className="w-10 h-10 border-2 border-primary-500 border-t-transparent rounded-full animate-spin" /></div>;
  if (!question) return <div className="text-center text-slate-400 mt-20">Question not found.</div>;

  return (
    <div className="space-y-6">
      <Link to="/coding" className="flex items-center gap-2 text-slate-400 hover:text-white text-sm transition-colors">
        <FiArrowLeft /> Back to Problems
      </Link>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 h-[calc(100vh-12rem)]">
        {/* Problem Description */}
        <div className="card overflow-y-auto space-y-4">
          <div className="flex items-center gap-3 flex-wrap">
            <h1 className="text-xl font-bold text-white">{question.title}</h1>
            <span className={`badge ${diffBadge[question.difficulty] || 'badge-primary'}`}>{question.difficulty}</span>
            <span className="badge bg-slate-700/50 text-slate-300 border border-white/10">{question.category}</span>
          </div>

          <p className="text-slate-300 text-sm leading-relaxed">{question.description}</p>

          {question.constraints && (
            <div>
              <h3 className="text-slate-400 text-xs font-semibold uppercase tracking-wider mb-2">Constraints</h3>
              <p className="text-slate-300 text-sm">{question.constraints}</p>
            </div>
          )}

          <div className="space-y-3">
            <div className="p-4 rounded-xl bg-white/3 border border-white/5">
              <p className="text-slate-400 text-xs font-semibold mb-2">SAMPLE INPUT</p>
              <code className="text-green-400 text-sm font-mono">{question.sampleInput}</code>
            </div>
            <div className="p-4 rounded-xl bg-white/3 border border-white/5">
              <p className="text-slate-400 text-xs font-semibold mb-2">SAMPLE OUTPUT</p>
              <code className="text-blue-400 text-sm font-mono">{question.sampleOutput}</code>
            </div>
            {question.explanation && (
              <div className="p-4 rounded-xl bg-white/3 border border-white/5">
                <p className="text-slate-400 text-xs font-semibold mb-2">EXPLANATION</p>
                <p className="text-slate-300 text-sm">{question.explanation}</p>
              </div>
            )}
          </div>

          {question.companies?.length > 0 && (
            <div>
              <p className="text-slate-400 text-xs font-semibold mb-2">ASKED BY</p>
              <div className="flex flex-wrap gap-2">
                {question.companies.map(c => <span key={c} className="badge bg-slate-700/50 text-slate-300 border border-white/10 text-xs">{c}</span>)}
              </div>
            </div>
          )}
        </div>

        {/* Code Editor */}
        <div className="flex flex-col card overflow-hidden">
          <div className="flex items-center justify-between mb-3">
            <div className="flex gap-1">
              {languages.map(l => (
                <button key={l} onClick={() => handleLangChange(l)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${lang === l ? 'bg-primary-500/20 text-primary-300' : 'text-slate-400 hover:text-slate-200'}`}>
                  {l.charAt(0).toUpperCase() + l.slice(1)}
                </button>
              ))}
            </div>
            <button 
              onClick={handleRunCode}
              disabled={executing}
              className="btn-primary text-xs px-4 py-1.5 gap-1"
            >
              {executing ? <div className="w-3 h-3 border-2 border-white border-t-transparent rounded-full animate-spin" /> : <FiPlay size={12} />}
              {executing ? 'Running...' : 'Run'}
            </button>
          </div>
          <textarea
            id="code-editor"
            value={code}
            onChange={e => setCode(e.target.value)}
            className="flex-1 bg-dark-900/60 text-green-300 font-mono text-sm p-4 rounded-xl resize-none outline-none border border-white/5 focus:border-primary-500/30"
            spellCheck={false}
          />
          
          {/* Output Console */}
          <div className="mt-4 bg-dark-950 rounded-xl border border-white/5 overflow-hidden flex flex-col h-48">
            <div className="bg-white/5 px-4 py-2 text-xs font-semibold text-slate-400 flex justify-between items-center">
              <span>Console Output</span>
              {output && output.code !== undefined && (
                <span className={`badge ${output.code === 0 ? 'badge-success' : 'badge-danger'}`}>
                  Exit: {output.code}
                </span>
              )}
            </div>
            <div className="flex-1 p-4 overflow-y-auto font-mono text-sm">
              {!output && !executing && (
                <p className="text-slate-500 italic text-center mt-10">Run code to see output here</p>
              )}
              {executing && (
                <p className="text-primary-400 animate-pulse text-center mt-10">Executing code...</p>
              )}
              {output && (
                <div className="space-y-2">
                  {output.stdout && (
                    <pre className="text-slate-300 whitespace-pre-wrap">{output.stdout}</pre>
                  )}
                  {output.stderr && (
                    <pre className="text-red-400 whitespace-pre-wrap">{output.stderr}</pre>
                  )}
                  {!output.stdout && !output.stderr && output.code === 0 && (
                    <span className="text-slate-500 italic">Program exited with no output.</span>
                  )}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
