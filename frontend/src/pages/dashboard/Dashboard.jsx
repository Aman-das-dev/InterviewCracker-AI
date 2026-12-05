import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Line, Doughnut } from 'react-chartjs-2';
import {
  Chart as ChartJS, CategoryScale, LinearScale, PointElement,
  LineElement, Title, Tooltip, Legend, ArcElement, Filler
} from 'chart.js';
import { FiMic, FiFileText, FiTrendingUp, FiAward, FiClock, FiArrowRight } from 'react-icons/fi';
import { HiSparkles } from 'react-icons/hi2';
import { dashboardAPI } from '../../api/api';
import { useAuth } from '../../context/AuthContext';
import toast from 'react-hot-toast';

ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, Title, Tooltip, Legend, ArcElement, Filler);

const chartOptions = {
  responsive: true,
  plugins: { legend: { display: false }, tooltip: { backgroundColor: 'rgba(15,23,42,0.9)', borderColor: 'rgba(99,102,241,0.3)', borderWidth: 1, titleColor: '#e2e8f0', bodyColor: '#94a3b8' } },
  scales: { x: { grid: { color: 'rgba(255,255,255,0.05)' }, ticks: { color: '#64748b' } }, y: { grid: { color: 'rgba(255,255,255,0.05)' }, ticks: { color: '#64748b' }, min: 0, max: 10 } },
};

const getScoreColor = (score) => {
  if (score >= 8) return 'text-green-400';
  if (score >= 6) return 'text-blue-400';
  if (score >= 4) return 'text-yellow-400';
  return 'text-red-400';
};

export default function Dashboard() {
  const { user } = useAuth();
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    dashboardAPI.getStats()
      .then(({ data }) => setStats(data.stats))
      .catch(() => toast.error('Failed to load dashboard data.'))
      .finally(() => setLoading(false));
  }, []);

  const statCards = [
    { icon: FiMic, label: 'Total Interviews', value: stats?.totalInterviews || 0, color: 'from-primary-500 to-primary-600', bg: 'bg-primary-500/10' },
    { icon: FiTrendingUp, label: 'Average Score', value: stats?.averageScore ? `${stats.averageScore}/10` : '—', color: 'from-green-500 to-emerald-600', bg: 'bg-green-500/10' },
    { icon: FiFileText, label: 'Resumes Analyzed', value: stats?.resumesAnalyzed || 0, color: 'from-accent-500 to-accent-600', bg: 'bg-accent-500/10' },
    { icon: FiClock, label: 'This Week', value: stats?.weeklyInterviews || 0, color: 'from-orange-500 to-amber-600', bg: 'bg-orange-500/10' },
  ];

  const lineData = {
    labels: stats?.scoreHistory?.map(h => new Date(h.date).toLocaleDateString('en-IN', { month: 'short', day: 'numeric' })) || [],
    datasets: [{
      label: 'Score', data: stats?.scoreHistory?.map(h => h.score) || [],
      borderColor: '#6366f1', backgroundColor: 'rgba(99,102,241,0.1)',
      tension: 0.4, fill: true, pointBackgroundColor: '#6366f1', pointRadius: 4,
    }],
  };

  const doughnutData = {
    labels: ['0-2', '2-4', '4-6', '6-8', '8-10'],
    datasets: [{ data: stats?.scoreDistribution || [0, 0, 0, 0, 0], backgroundColor: ['#ef4444', '#f97316', '#eab308', '#3b82f6', '#10b981'], borderWidth: 0, hoverOffset: 8 }],
  };

  if (loading) return (
    <div className="flex items-center justify-center h-64">
      <div className="flex flex-col items-center gap-4">
        <div className="w-10 h-10 border-2 border-primary-500 border-t-transparent rounded-full animate-spin" />
        <p className="text-slate-400">Loading dashboard...</p>
      </div>
    </div>
  );

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="page-title">Dashboard</h1>
          <p className="text-slate-400">Welcome back, <span className="text-primary-300 font-medium">{user?.name}</span> 👋</p>
        </div>
        <Link to="/interview" className="btn-primary">
          <HiSparkles /> New Interview
        </Link>
      </div>

      {/* Stat Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {statCards.map((card, i) => (
          <motion.div key={card.label} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.1 }} className="card">
            <div className="flex items-center gap-4">
              <div className={`w-12 h-12 rounded-xl ${card.bg} bg-gradient-to-br ${card.color} flex items-center justify-center text-white text-xl`}>
                <card.icon />
              </div>
              <div>
                <div className="text-2xl font-bold text-white">{card.value}</div>
                <div className="text-xs text-slate-400">{card.label}</div>
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Score History */}
        <div className="lg:col-span-2 card">
          <h2 className="text-lg font-semibold text-white mb-4">Score History</h2>
          {stats?.scoreHistory?.length > 0 ? (
            <Line data={lineData} options={chartOptions} />
          ) : (
            <div className="h-48 flex items-center justify-center">
              <div className="text-center">
                <FiTrendingUp className="text-4xl text-slate-600 mx-auto mb-2" />
                <p className="text-slate-500 text-sm">Complete an interview to see your progress</p>
                <Link to="/interview" className="text-primary-400 text-sm hover:text-primary-300 mt-1 inline-block">Start Now →</Link>
              </div>
            </div>
          )}
        </div>

        {/* Score Distribution */}
        <div className="card">
          <h2 className="text-lg font-semibold text-white mb-4">Score Distribution</h2>
          {stats?.totalInterviews > 0 ? (
            <div className="flex items-center justify-center h-48">
              <Doughnut data={doughnutData} options={{ responsive: true, plugins: { legend: { position: 'bottom', labels: { color: '#94a3b8', font: { size: 11 } } } } }} />
            </div>
          ) : (
            <div className="h-48 flex items-center justify-center">
              <div className="text-center text-slate-500 text-sm">No data yet</div>
            </div>
          )}
        </div>
      </div>

      {/* Recent Interviews + Skill Performance */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Recent */}
        <div className="card">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-semibold text-white">Recent Interviews</h2>
            <Link to="/interview/history" className="text-primary-400 text-sm hover:text-primary-300 flex items-center gap-1">View All <FiArrowRight size={12} /></Link>
          </div>
          {stats?.recentInterviews?.length > 0 ? (
            <div className="space-y-3">
              {stats.recentInterviews.map(iv => (
                <div key={iv._id} className="flex items-center justify-between p-3 rounded-xl bg-white/3 hover:bg-white/5 transition-colors">
                  <div>
                    <p className="text-white font-medium text-sm">{iv.jobRole}</p>
                    <p className="text-slate-500 text-xs capitalize">{iv.experienceLevel} · {new Date(iv.createdAt).toLocaleDateString()}</p>
                  </div>
                  <div className="text-right">
                    <p className={`font-bold ${getScoreColor(iv.overallScore)}`}>{iv.overallScore || '—'}/10</p>
                    <span className={`text-xs px-2 py-0.5 rounded-full ${iv.status === 'completed' ? 'bg-green-500/20 text-green-400' : 'bg-yellow-500/20 text-yellow-400'}`}>
                      {iv.status}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="h-32 flex items-center justify-center">
              <div className="text-center">
                <FiMic className="text-3xl text-slate-600 mx-auto mb-2" />
                <p className="text-slate-500 text-sm">No interviews yet</p>
                <Link to="/interview" className="text-primary-400 text-sm hover:text-primary-300">Start your first →</Link>
              </div>
            </div>
          )}
        </div>

        {/* Skill Performance */}
        <div className="card">
          <h2 className="text-lg font-semibold text-white mb-4">Performance by Role</h2>
          {stats?.skillPerformance?.length > 0 ? (
            <div className="space-y-3">
              {stats.skillPerformance.slice(0, 5).map(skill => (
                <div key={skill.role}>
                  <div className="flex justify-between text-sm mb-1">
                    <span className="text-slate-300">{skill.role}</span>
                    <span className={`font-medium ${getScoreColor(skill.averageScore)}`}>{skill.averageScore}/10</span>
                  </div>
                  <div className="h-2 bg-white/5 rounded-full overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }} animate={{ width: `${(skill.averageScore / 10) * 100}%` }}
                      transition={{ duration: 0.8, ease: 'easeOut' }}
                      className="h-full rounded-full bg-gradient-to-r from-primary-500 to-accent-500"
                    />
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="h-32 flex items-center justify-center">
              <p className="text-slate-500 text-sm">Complete interviews to see skill breakdown</p>
            </div>
          )}
        </div>
      </div>

      {/* Quick Actions */}
      <div className="card">
        <h2 className="text-lg font-semibold text-white mb-4">Quick Actions</h2>
        <div className="grid grid-cols-2 md:grid-cols-5 gap-3">
          {[
            { to: '/interview', icon: FiMic, label: 'Mock Interview', color: 'from-primary-500 to-primary-600' },
            { to: '/resume', icon: FiFileText, label: 'Analyze Resume', color: 'from-accent-500 to-accent-600' },
            { to: '/companies', icon: FiAward, label: 'Company Prep', color: 'from-blue-500 to-blue-600' },
            { to: '/mentor', icon: HiSparkles, label: 'Ask AI Mentor', color: 'from-orange-500 to-amber-600' },
            { to: '#', icon: FiTrendingUp, label: 'Desktop Copilot', color: 'from-emerald-500 to-teal-600' },
          ].map(action => (
            <Link
              key={action.label}
              to={action.to}
              onClick={(e) => action.label === 'Desktop Copilot' && (e.preventDefault(), toast.success('Desktop Copilot app is running natively on your machine!'))}
              className="flex flex-col items-center gap-3 p-4 rounded-xl bg-white/3 hover:bg-white/6 border border-white/5 hover:border-primary-500/20 transition-all duration-200 group"
            >
              <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${action.color} flex items-center justify-center text-white group-hover:scale-110 transition-transform`}>
                <action.icon />
              </div>
              <span className="text-xs text-slate-400 group-hover:text-slate-200 text-center font-medium">{action.label}</span>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
