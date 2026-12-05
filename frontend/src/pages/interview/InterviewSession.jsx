import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { FiSend, FiChevronRight, FiFlag, FiMic, FiCheckCircle } from 'react-icons/fi';
import { HiSparkles } from 'react-icons/hi2';
import { interviewAPI } from '../../api/api';
import toast from 'react-hot-toast';

const typeColors = { technical: 'badge-primary', hr: 'bg-green-500/20 text-green-300 border border-green-500/30', behavioral: 'bg-orange-500/20 text-orange-300 border border-orange-500/30' };

export default function InterviewSession() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [interview, setInterview] = useState(null);
  const [currentIdx, setCurrentIdx] = useState(0);
  const [answer, setAnswer] = useState('');
  const [evaluation, setEvaluation] = useState(null);
  const [submitting, setSubmitting] = useState(false);
  const [completing, setCompleting] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    interviewAPI.getById(id)
      .then(({ data }) => setInterview(data.interview))
      .catch(() => toast.error('Interview not found.'))
      .finally(() => setLoading(false));
  }, [id]);

  const currentQ = interview?.questions?.[currentIdx];
  const totalQ = interview?.questions?.length || 0;
  const progress = ((currentIdx) / totalQ) * 100;
  const isLastQuestion = currentIdx === totalQ - 1;

  const handleSubmitAnswer = async () => {
    if (!answer.trim()) return toast.error('Please write an answer before submitting.');
    setSubmitting(true);
    try {
      const { data } = await interviewAPI.evaluate({ interviewId: id, questionIndex: currentIdx, answer });
      setEvaluation(data.evaluation);
      setInterview(prev => {
        const updated = { ...prev };
        updated.questions[currentIdx] = data.question;
        return updated;
      });
    } catch (err) {
      toast.error(err.response?.data?.message || 'Evaluation failed.');
    } finally {
      setSubmitting(false);
    }
  };

  const handleNext = () => {
    setCurrentIdx(prev => prev + 1);
    setAnswer('');
    setEvaluation(null);
  };

  const handleComplete = async () => {
    setCompleting(true);
    try {
      await interviewAPI.complete({ interviewId: id });
      navigate(`/interview/result/${id}`);
    } catch (err) {
      toast.error('Failed to complete interview.');
    } finally {
      setCompleting(false);
    }
  };

  if (loading) return <div className="flex items-center justify-center h-64"><div className="w-10 h-10 border-2 border-primary-500 border-t-transparent rounded-full animate-spin" /></div>;
  if (!interview) return <div className="text-center text-slate-400 mt-20">Interview not found.</div>;

  return (
    <div className="max-w-3xl mx-auto space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="page-title">Interview Session</h1>
          <p className="text-slate-400">{interview.jobRole} · {interview.experienceLevel}</p>
        </div>
        <div className="text-right">
          <p className="text-2xl font-bold text-white">{currentIdx + 1}<span className="text-slate-500 text-lg">/{totalQ}</span></p>
          <p className="text-xs text-slate-500">Questions</p>
        </div>
      </div>

      {/* Progress bar */}
      <div className="h-2 bg-white/5 rounded-full overflow-hidden">
        <motion.div
          animate={{ width: `${progress}%` }}
          transition={{ duration: 0.5 }}
          className="h-full bg-gradient-to-r from-primary-500 to-accent-500 rounded-full"
        />
      </div>

      {/* Question Card */}
      <AnimatePresence mode="wait">
        <motion.div
          key={currentIdx}
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -20 }}
          className="card"
        >
          <div className="flex items-start justify-between gap-4 mb-4">
            <div className="flex items-center gap-2 flex-wrap">
              <span className={`badge ${typeColors[currentQ?.questionType] || 'badge-primary'}`}>
                {currentQ?.questionType}
              </span>
              <span className="text-xs text-slate-500">Q{currentIdx + 1}</span>
            </div>
            <FiMic className="text-primary-400 flex-shrink-0 mt-1" />
          </div>
          <h2 className="text-white text-lg font-medium leading-relaxed mb-6">{currentQ?.question}</h2>

          {!evaluation ? (
            <>
              <textarea
                id="answer-textarea"
                value={answer}
                onChange={e => setAnswer(e.target.value)}
                className="input w-full h-40 resize-none mb-4"
                placeholder="Type your answer here... Be detailed and specific. Use examples from your experience."
              />
              <button
                id="submit-answer-btn"
                onClick={handleSubmitAnswer}
                disabled={submitting || !answer.trim()}
                className="btn-primary w-full justify-center"
              >
                {submitting ? <><div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" /> Evaluating with AI...</> : <><FiSend /> Submit Answer</>}
              </button>
            </>
          ) : (
            <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="space-y-4">
              {/* Score */}
              <div className="flex items-center gap-4 p-4 rounded-xl bg-white/5">
                <div className={`text-4xl font-bold ${evaluation.score >= 7 ? 'text-green-400' : evaluation.score >= 5 ? 'text-yellow-400' : 'text-red-400'}`}>
                  {evaluation.score}/10
                </div>
                <div className="flex-1">
                  <p className="text-white font-medium mb-1">AI Feedback</p>
                  <p className="text-slate-300 text-sm">{evaluation.feedback}</p>
                </div>
              </div>

              {/* Strengths */}
              {evaluation.strengths?.length > 0 && (
                <div>
                  <p className="text-green-400 text-sm font-medium mb-2 flex items-center gap-1"><FiCheckCircle /> Strengths</p>
                  <ul className="space-y-1">
                    {evaluation.strengths.map((s, i) => <li key={i} className="text-slate-300 text-sm flex items-start gap-2"><span className="text-green-400 mt-0.5">+</span>{s}</li>)}
                  </ul>
                </div>
              )}

              {/* Improvements */}
              {evaluation.improvementSuggestions?.length > 0 && (
                <div>
                  <p className="text-amber-400 text-sm font-medium mb-2">💡 Improvement Suggestions</p>
                  <ul className="space-y-1">
                    {evaluation.improvementSuggestions.map((s, i) => <li key={i} className="text-slate-300 text-sm flex items-start gap-2"><span className="text-amber-400 mt-0.5">→</span>{s}</li>)}
                  </ul>
                </div>
              )}

              {/* Next / Complete */}
              <div className="pt-2">
                {!isLastQuestion ? (
                  <button id="next-question-btn" onClick={handleNext} className="btn-primary w-full justify-center">
                    Next Question <FiChevronRight />
                  </button>
                ) : (
                  <button id="complete-btn" onClick={handleComplete} disabled={completing} className="btn-accent w-full justify-center">
                    {completing ? <><div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" /> Finishing...</> : <><FiFlag /> Complete Interview & See Results</>}
                  </button>
                )}
              </div>
            </motion.div>
          )}
        </motion.div>
      </AnimatePresence>

      {/* Question dots */}
      <div className="flex items-center justify-center gap-1.5">
        {interview.questions.map((q, i) => (
          <div
            key={i}
            className={`h-2 rounded-full transition-all duration-300 ${i === currentIdx ? 'w-6 bg-primary-500' : q.score > 0 ? 'w-2 bg-green-500' : 'w-2 bg-white/20'}`}
          />
        ))}
      </div>
    </div>
  );
}
