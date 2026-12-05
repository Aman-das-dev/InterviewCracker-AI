import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FiBriefcase, FiUser, FiZap, FiArrowRight, FiPlus, FiX } from 'react-icons/fi';
import { HiSparkles } from 'react-icons/hi2';
import { interviewAPI } from '../../api/api';
import toast from 'react-hot-toast';

const experienceLevels = [
  { value: 'fresher', label: 'Fresher (0-1 yr)', desc: 'Just graduated or < 1 year experience' },
  { value: 'junior', label: 'Junior (1-3 yrs)', desc: '1-3 years of professional experience' },
  { value: 'mid', label: 'Mid-level (3-5 yrs)', desc: '3-5 years, working independently' },
  { value: 'senior', label: 'Senior (5-8 yrs)', desc: '5+ years, mentoring others' },
  { value: 'lead', label: 'Lead (8+ yrs)', desc: 'Tech lead / architecture decisions' },
];

const suggestedSkills = ['JavaScript', 'Python', 'Java', 'React', 'Node.js', 'SQL', 'AWS', 'Docker', 'System Design', 'DSA', 'Machine Learning', 'TypeScript'];

export default function MockInterview() {
  const navigate = useNavigate();
  const [form, setForm] = useState({ jobRole: '', experienceLevel: '', skills: [] });
  const [skillInput, setSkillInput] = useState('');
  const [loading, setLoading] = useState(false);

  const addSkill = (skill) => {
    const s = skill.trim();
    if (s && !form.skills.includes(s) && form.skills.length < 10) {
      setForm({ ...form, skills: [...form.skills, s] });
      setSkillInput('');
    }
  };

  const removeSkill = (skill) => setForm({ ...form, skills: form.skills.filter(s => s !== skill) });

  const handleStart = async () => {
    if (!form.jobRole.trim()) return toast.error('Please enter a job role.');
    if (!form.experienceLevel) return toast.error('Please select your experience level.');
    if (form.skills.length === 0) return toast.error('Add at least one skill.');
    setLoading(true);
    try {
      const { data } = await interviewAPI.generate(form);
      toast.success('Interview questions generated!');
      navigate(`/interview/session/${data.interview._id}`);
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to generate interview.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-3xl mx-auto space-y-8">
      <div>
        <h1 className="page-title">AI Mock Interview</h1>
        <p className="text-slate-400">Set up your personalized interview session. Our AI will generate questions tailored to your role and experience.</p>
      </div>

      {/* Step 1: Job Role */}
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="card">
        <div className="flex items-center gap-3 mb-4">
          <div className="w-8 h-8 bg-primary-500/20 rounded-lg flex items-center justify-center text-primary-400"><FiBriefcase /></div>
          <h2 className="text-white font-semibold">Job Role</h2>
        </div>
        <input
          id="job-role-input"
          type="text"
          value={form.jobRole}
          onChange={e => setForm({ ...form, jobRole: e.target.value })}
          className="input"
          placeholder="e.g. Frontend Developer, Data Scientist, DevOps Engineer..."
        />
        <div className="flex flex-wrap gap-2 mt-3">
          {['Frontend Developer', 'Backend Developer', 'Full Stack Developer', 'Data Scientist', 'DevOps Engineer', 'Product Manager'].map(role => (
            <button key={role} onClick={() => setForm({ ...form, jobRole: role })} className="text-xs px-3 py-1.5 glass rounded-lg text-slate-400 hover:text-primary-300 hover:border-primary-500/30 border border-white/5 transition-all">
              {role}
            </button>
          ))}
        </div>
      </motion.div>

      {/* Step 2: Experience Level */}
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="card">
        <div className="flex items-center gap-3 mb-4">
          <div className="w-8 h-8 bg-accent-500/20 rounded-lg flex items-center justify-center text-accent-400"><FiUser /></div>
          <h2 className="text-white font-semibold">Experience Level</h2>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {experienceLevels.map(level => (
            <button
              key={level.value}
              id={`exp-${level.value}`}
              onClick={() => setForm({ ...form, experienceLevel: level.value })}
              className={`text-left p-4 rounded-xl border transition-all duration-200 ${form.experienceLevel === level.value ? 'border-primary-500/50 bg-primary-500/10 text-primary-300' : 'border-white/5 bg-white/3 text-slate-400 hover:border-white/15 hover:text-slate-200'}`}
            >
              <div className="font-medium text-sm">{level.label}</div>
              <div className="text-xs opacity-70 mt-0.5">{level.desc}</div>
            </button>
          ))}
        </div>
      </motion.div>

      {/* Step 3: Skills */}
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }} className="card">
        <div className="flex items-center gap-3 mb-4">
          <div className="w-8 h-8 bg-green-500/20 rounded-lg flex items-center justify-center text-green-400"><FiZap /></div>
          <h2 className="text-white font-semibold">Skills & Technologies</h2>
          <span className="text-xs text-slate-500">({form.skills.length}/10)</span>
        </div>
        <div className="flex gap-2 mb-3">
          <input
            id="skill-input"
            type="text"
            value={skillInput}
            onChange={e => setSkillInput(e.target.value)}
            onKeyDown={e => e.key === 'Enter' && addSkill(skillInput)}
            className="input flex-1"
            placeholder="Type a skill and press Enter..."
          />
          <button onClick={() => addSkill(skillInput)} className="btn-secondary px-4 py-3"><FiPlus /></button>
        </div>
        {form.skills.length > 0 && (
          <div className="flex flex-wrap gap-2 mb-3">
            {form.skills.map(skill => (
              <span key={skill} className="badge-primary gap-1">
                {skill}
                <button onClick={() => removeSkill(skill)} className="hover:text-red-400 transition-colors"><FiX size={10} /></button>
              </span>
            ))}
          </div>
        )}
        <div>
          <p className="text-xs text-slate-500 mb-2">Suggested:</p>
          <div className="flex flex-wrap gap-2">
            {suggestedSkills.filter(s => !form.skills.includes(s)).slice(0, 8).map(skill => (
              <button key={skill} onClick={() => addSkill(skill)} className="text-xs px-3 py-1.5 glass rounded-lg text-slate-400 hover:text-primary-300 border border-white/5 hover:border-primary-500/30 transition-all">
                + {skill}
              </button>
            ))}
          </div>
        </div>
      </motion.div>

      {/* Start Button */}
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }}>
        <button
          id="start-interview-btn"
          onClick={handleStart}
          disabled={loading}
          className="btn-primary w-full justify-center text-lg py-4"
        >
          {loading ? (
            <><div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" /> Generating Your Interview...</>
          ) : (
            <><HiSparkles /> Start AI Interview <FiArrowRight /></>
          )}
        </button>
        <p className="text-center text-slate-500 text-xs mt-3">~10 questions · Estimated 20-30 minutes</p>
      </motion.div>
    </div>
  );
}
