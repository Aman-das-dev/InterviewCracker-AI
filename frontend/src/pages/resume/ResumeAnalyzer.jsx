import { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FiUpload, FiFile, FiCheckCircle, FiAlertCircle, FiTrendingUp } from 'react-icons/fi';
import { HiSparkles } from 'react-icons/hi2';
import { resumeAPI } from '../../api/api';
import toast from 'react-hot-toast';

const ScoreBar = ({ label, value, max = 100 }) => (
  <div>
    <div className="flex justify-between text-sm mb-1.5">
      <span className="text-slate-300">{label}</span>
      <span className="text-white font-medium">{value}%</span>
    </div>
    <div className="h-2 bg-white/5 rounded-full overflow-hidden">
      <motion.div
        initial={{ width: 0 }}
        animate={{ width: `${value}%` }}
        transition={{ duration: 1, ease: 'easeOut' }}
        className={`h-full rounded-full ${value >= 70 ? 'bg-gradient-to-r from-green-500 to-emerald-400' : value >= 50 ? 'bg-gradient-to-r from-yellow-500 to-amber-400' : 'bg-gradient-to-r from-red-500 to-orange-400'}`}
      />
    </div>
  </div>
);

export default function ResumeAnalyzer() {
  const fileRef = useRef(null);
  const [file, setFile] = useState(null);
  const [targetRole, setTargetRole] = useState('Software Engineer');
  const [uploading, setUploading] = useState(false);
  const [result, setResult] = useState(null);
  const [dragOver, setDragOver] = useState(false);

  const handleFile = (f) => {
    if (!f) return;
    if (f.type !== 'application/pdf' && !f.name.endsWith('.docx')) return toast.error('Only PDF and DOCX files are supported.');
    if (f.size > 5 * 1024 * 1024) return toast.error('File size must be under 5MB.');
    setFile(f);
  };

  const handleDrop = (e) => {
    e.preventDefault();
    setDragOver(false);
    handleFile(e.dataTransfer.files[0]);
  };

  const handleAnalyze = async () => {
    if (!file) return toast.error('Please upload a resume first.');
    setUploading(true);
    const formData = new FormData();
    formData.append('resume', file);
    formData.append('targetRole', targetRole);
    try {
      const { data } = await resumeAPI.upload(formData);
      setResult(data.resume);
      toast.success('Resume analyzed successfully!');
    } catch (err) {
      toast.error(err.response?.data?.message || 'Analysis failed. Please try again.');
    } finally {
      setUploading(false);
    }
  };

  return (
    <div className="max-w-3xl mx-auto space-y-6">
      <div>
        <h1 className="page-title">Resume Analyzer</h1>
        <p className="text-slate-400">Get your ATS score, keyword analysis, and AI-powered improvement suggestions.</p>
      </div>

      {!result ? (
        <>
          {/* Upload Zone */}
          <div
            className={`card border-2 border-dashed cursor-pointer transition-all ${dragOver ? 'border-primary-400 bg-primary-500/5' : 'border-white/10 hover:border-primary-500/30'}`}
            onClick={() => fileRef.current?.click()}
            onDrop={handleDrop}
            onDragOver={e => { e.preventDefault(); setDragOver(true); }}
            onDragLeave={() => setDragOver(false)}
          >
            <input ref={fileRef} type="file" accept=".pdf,.docx" className="hidden" onChange={e => handleFile(e.target.files[0])} id="resume-file-input" />
            <div className="text-center py-8">
              {file ? (
                <>
                  <FiFile className="text-4xl text-primary-400 mx-auto mb-3" />
                  <p className="text-white font-medium">{file.name}</p>
                  <p className="text-slate-400 text-sm">{(file.size / 1024).toFixed(1)} KB · Ready to analyze</p>
                  <button onClick={e => { e.stopPropagation(); setFile(null); }} className="text-red-400 text-xs mt-2 hover:text-red-300">Remove</button>
                </>
              ) : (
                <>
                  <FiUpload className="text-4xl text-slate-500 mx-auto mb-3" />
                  <p className="text-white font-medium">Drop your resume here</p>
                  <p className="text-slate-400 text-sm">PDF or DOCX · Max 5MB</p>
                  <p className="text-primary-400 text-xs mt-2">or click to browse</p>
                </>
              )}
            </div>
          </div>

          <div>
            <label className="label">Target Job Role</label>
            <input
              id="target-role-input"
              type="text"
              value={targetRole}
              onChange={e => setTargetRole(e.target.value)}
              className="input"
              placeholder="e.g. Software Engineer, Data Analyst..."
            />
          </div>

          <button id="analyze-btn" onClick={handleAnalyze} disabled={uploading || !file} className="btn-primary w-full justify-center text-base py-4">
            {uploading ? <><div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" /> Analyzing with AI...</> : <><HiSparkles /> Analyze Resume</>}
          </button>
        </>
      ) : (
        <AnimatePresence>
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-6">
            {/* ATS Score */}
            <div className="card text-center">
              <div className={`text-6xl font-bold mb-2 ${result.atsScore >= 70 ? 'text-green-400' : result.atsScore >= 50 ? 'text-yellow-400' : 'text-red-400'}`}>
                {result.atsScore}%
              </div>
              <p className="text-white font-semibold text-lg">ATS Score</p>
              <p className="text-slate-400 text-sm mt-1">{result.experienceSummary}</p>
            </div>

            {/* Score bars */}
            <div className="card space-y-4">
              <h2 className="text-white font-semibold flex items-center gap-2"><FiTrendingUp /> Detailed Breakdown</h2>
              <ScoreBar label="ATS Compatibility" value={result.atsScore} />
              <ScoreBar label="Keyword Relevance" value={Math.min(100, result.skillsFound?.length * 8 || 20)} />
              <ScoreBar label="Overall Quality" value={Math.max(20, result.atsScore - 10)} />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {/* Skills Found */}
              <div className="card">
                <h3 className="text-green-400 font-semibold mb-3 flex items-center gap-2"><FiCheckCircle /> Skills Detected ({result.skillsFound?.length || 0})</h3>
                <div className="flex flex-wrap gap-2">
                  {(result.skillsFound || []).map(s => <span key={s} className="badge-success text-xs">{s}</span>)}
                  {(!result.skillsFound || result.skillsFound.length === 0) && <p className="text-slate-500 text-sm">No skills detected</p>}
                </div>
              </div>
              {/* Missing Keywords */}
              <div className="card">
                <h3 className="text-amber-400 font-semibold mb-3 flex items-center gap-2"><FiAlertCircle /> Missing Keywords</h3>
                <div className="flex flex-wrap gap-2">
                  {(result.missingKeywords || []).map(k => <span key={k} className="badge-warning text-xs">{k}</span>)}
                  {(!result.missingKeywords || result.missingKeywords.length === 0) && <p className="text-slate-500 text-sm">No major gaps found</p>}
                </div>
              </div>
            </div>

            {/* Suggestions */}
            <div className="card">
              <h3 className="text-primary-400 font-semibold mb-3 flex items-center gap-2"><HiSparkles /> AI Suggestions</h3>
              <ul className="space-y-2">
                {(result.suggestions || []).map((s, i) => (
                  <li key={i} className="text-slate-300 text-sm flex items-start gap-2">
                    <span className="text-primary-400 mt-0.5">{i + 1}.</span>{s}
                  </li>
                ))}
              </ul>
            </div>

            {/* Full Report */}
            {result.feedbackReport && (
              <div className="card">
                <h3 className="text-white font-semibold mb-3">Full Feedback Report</h3>
                <p className="text-slate-300 text-sm leading-relaxed whitespace-pre-line">{result.feedbackReport}</p>
              </div>
            )}

            <button onClick={() => { setResult(null); setFile(null); }} className="btn-secondary w-full justify-center">
              Analyze Another Resume
            </button>
          </motion.div>
        </AnimatePresence>
      )}
    </div>
  );
}
