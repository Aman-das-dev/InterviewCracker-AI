import { useState } from 'react';
import { motion } from 'framer-motion';
import { FiUser, FiMail, FiLock, FiSave } from 'react-icons/fi';
import { useAuth } from '../context/AuthContext';
import { authAPI } from '../api/api';
import toast from 'react-hot-toast';

export default function ProfilePage() {
  const { user, updateUser } = useAuth();
  const [name, setName] = useState(user?.name || '');
  const [saving, setSaving] = useState(false);
  const [pwForm, setPwForm] = useState({ current: '', next: '', confirm: '' });
  const [savingPw, setSavingPw] = useState(false);

  const saveProfile = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      const { data } = await authAPI.updateProfile({ name });
      updateUser(data.user);
      toast.success('Profile updated!');
    } catch { toast.error('Failed to update profile.'); }
    finally { setSaving(false); }
  };

  const changePw = async (e) => {
    e.preventDefault();
    if (pwForm.next !== pwForm.confirm) return toast.error('Passwords do not match.');
    if (pwForm.next.length < 6) return toast.error('Password must be at least 6 characters.');
    setSavingPw(true);
    try {
      await authAPI.changePassword({ currentPassword: pwForm.current, newPassword: pwForm.next });
      toast.success('Password changed successfully!');
      setPwForm({ current: '', next: '', confirm: '' });
    } catch (err) { toast.error(err.response?.data?.message || 'Failed to change password.'); }
    finally { setSavingPw(false); }
  };

  return (
    <div className="max-w-2xl mx-auto space-y-6">
      <div>
        <h1 className="page-title">My Profile</h1>
        <p className="text-slate-400">Manage your account settings</p>
      </div>

      {/* Avatar + Stats */}
      <div className="card flex items-center gap-6">
        <div className="w-20 h-20 bg-gradient-to-br from-primary-500 to-accent-500 rounded-2xl flex items-center justify-center text-white text-3xl font-bold shadow-glow-primary">
          {user?.name?.[0]?.toUpperCase()}
        </div>
        <div>
          <h2 className="text-xl font-bold text-white">{user?.name}</h2>
          <p className="text-slate-400">{user?.email}</p>
          <div className="flex gap-4 mt-2">
            <div><span className="text-primary-400 font-bold">{user?.totalInterviews || 0}</span> <span className="text-slate-500 text-sm">Interviews</span></div>
            <div><span className="text-green-400 font-bold">{user?.averageScore || 0}</span> <span className="text-slate-500 text-sm">Avg Score</span></div>
          </div>
        </div>
      </div>

      {/* Edit Profile */}
      <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="card">
        <h2 className="text-white font-semibold mb-4 flex items-center gap-2"><FiUser /> Personal Info</h2>
        <form onSubmit={saveProfile} className="space-y-4">
          <div>
            <label className="label">Full Name</label>
            <input id="profile-name" type="text" value={name} onChange={e => setName(e.target.value)} className="input" />
          </div>
          <div>
            <label className="label">Email Address</label>
            <input type="email" value={user?.email || ''} disabled className="input opacity-60 cursor-not-allowed" />
            <p className="text-slate-600 text-xs mt-1">Email cannot be changed</p>
          </div>
          <button type="submit" id="save-profile-btn" disabled={saving} className="btn-primary">
            {saving ? <><div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" /> Saving...</> : <><FiSave /> Save Changes</>}
          </button>
        </form>
      </motion.div>

      {/* Change Password */}
      <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="card">
        <h2 className="text-white font-semibold mb-4 flex items-center gap-2"><FiLock /> Change Password</h2>
        <form onSubmit={changePw} className="space-y-4">
          <div>
            <label className="label">Current Password</label>
            <input id="current-pw" type="password" value={pwForm.current} onChange={e => setPwForm({ ...pwForm, current: e.target.value })} className="input" placeholder="••••••••" />
          </div>
          <div>
            <label className="label">New Password</label>
            <input id="new-pw" type="password" value={pwForm.next} onChange={e => setPwForm({ ...pwForm, next: e.target.value })} className="input" placeholder="Min. 6 characters" />
          </div>
          <div>
            <label className="label">Confirm New Password</label>
            <input id="confirm-pw" type="password" value={pwForm.confirm} onChange={e => setPwForm({ ...pwForm, confirm: e.target.value })} className="input" placeholder="Repeat new password" />
          </div>
          <button type="submit" id="change-pw-btn" disabled={savingPw} className="btn-secondary">
            {savingPw ? 'Changing...' : 'Change Password'}
          </button>
        </form>
      </motion.div>
    </div>
  );
}
