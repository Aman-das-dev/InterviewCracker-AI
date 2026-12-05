import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { FiUsers, FiMic, FiFileText, FiBook, FiCode, FiTrash2 } from 'react-icons/fi';
import { adminAPI } from '../../api/api';
import toast from 'react-hot-toast';

export default function AdminPanel() {
  const [stats, setStats] = useState(null);
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('stats');

  useEffect(() => {
    Promise.all([adminAPI.getStats(), adminAPI.getUsers()])
      .then(([statsRes, usersRes]) => {
        setStats(statsRes.data.stats);
        setUsers(usersRes.data.users);
      })
      .catch(() => toast.error('Failed to load admin data.'))
      .finally(() => setLoading(false));
  }, []);

  const deleteUser = async (id) => {
    if (!window.confirm('Are you sure you want to delete this user?')) return;
    try {
      await adminAPI.deleteUser(id);
      setUsers(prev => prev.filter(u => u._id !== id));
      toast.success('User deleted.');
    } catch { toast.error('Failed to delete user.'); }
  };

  if (loading) return <div className="flex items-center justify-center h-64"><div className="w-10 h-10 border-2 border-amber-500 border-t-transparent rounded-full animate-spin" /></div>;

  const statCards = [
    { icon: FiUsers, label: 'Total Users', value: stats?.totalUsers, color: 'from-blue-500 to-blue-600' },
    { icon: FiMic, label: 'Interviews', value: stats?.totalInterviews, color: 'from-primary-500 to-primary-600' },
    { icon: FiFileText, label: 'Resumes', value: stats?.totalResumes, color: 'from-accent-500 to-accent-600' },
    { icon: FiBook, label: 'Companies', value: stats?.totalCompanies, color: 'from-green-500 to-emerald-600' },
    { icon: FiCode, label: 'Coding Q\'s', value: stats?.totalCodingQuestions, color: 'from-orange-500 to-amber-600' },
    { icon: FiUsers, label: 'New This Month', value: stats?.newUsersThisMonth, color: 'from-pink-500 to-rose-600' },
  ];

  return (
    <div className="space-y-8 max-w-6xl mx-auto">
      <div>
        <h1 className="page-title text-amber-400">Admin Panel</h1>
        <p className="text-slate-400">Platform management and analytics</p>
      </div>

      {/* Stat Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-3 gap-4">
        {statCards.map((card, i) => (
          <motion.div key={card.label} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.05 }} className="card">
            <div className="flex items-center gap-3">
              <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${card.color} flex items-center justify-center text-white`}><card.icon /></div>
              <div>
                <div className="text-2xl font-bold text-white">{card.value ?? '—'}</div>
                <div className="text-xs text-slate-400">{card.label}</div>
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Users Table */}
      <div className="card overflow-x-auto">
        <h2 className="text-white font-semibold mb-4">User Management</h2>
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-white/5 text-slate-400">
              <th className="text-left py-3 pr-4">Name</th>
              <th className="text-left py-3 pr-4">Email</th>
              <th className="text-left py-3 pr-4">Role</th>
              <th className="text-left py-3 pr-4">Interviews</th>
              <th className="text-left py-3 pr-4">Joined</th>
              <th className="text-left py-3"></th>
            </tr>
          </thead>
          <tbody>
            {users.map((u) => (
              <tr key={u._id} className="border-b border-white/3 hover:bg-white/3 transition-colors">
                <td className="py-3 pr-4 text-white font-medium">{u.name}</td>
                <td className="py-3 pr-4 text-slate-400">{u.email}</td>
                <td className="py-3 pr-4">
                  <span className={`badge ${u.role === 'admin' ? 'badge-warning' : 'badge-primary'} text-xs`}>{u.role}</span>
                </td>
                <td className="py-3 pr-4 text-slate-400">{u.totalInterviews}</td>
                <td className="py-3 pr-4 text-slate-500">{new Date(u.createdAt).toLocaleDateString()}</td>
                <td className="py-3">
                  {u.role !== 'admin' && (
                    <button onClick={() => deleteUser(u._id)} className="text-red-400 hover:text-red-300 transition-colors p-1">
                      <FiTrash2 size={14} />
                    </button>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {users.length === 0 && <p className="text-center text-slate-500 py-8">No users found.</p>}
      </div>
    </div>
  );
}
