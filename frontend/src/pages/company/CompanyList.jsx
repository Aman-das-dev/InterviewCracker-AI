import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FiSearch, FiArrowRight } from 'react-icons/fi';
import { companyAPI } from '../../api/api';
import toast from 'react-hot-toast';

const difficultyColor = { Easy: 'badge-success', Medium: 'badge-warning', Hard: 'badge-danger', 'Very Hard': 'badge-danger' };
const categoryColor = { Product: 'bg-purple-500/20 text-purple-300 border border-purple-500/30', Service: 'bg-blue-500/20 text-blue-300 border border-blue-500/30' };

export default function CompanyList() {
  const [companies, setCompanies] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [filter, setFilter] = useState('All');

  useEffect(() => {
    companyAPI.getAll()
      .then(({ data }) => setCompanies(data.companies))
      .catch(() => toast.error('Failed to load companies.'))
      .finally(() => setLoading(false));
  }, []);

  const filtered = companies.filter(c => {
    const matchSearch = c.name.toLowerCase().includes(search.toLowerCase());
    const matchFilter = filter === 'All' || c.category === filter;
    return matchSearch && matchFilter;
  });

  if (loading) return <div className="flex items-center justify-center h-64"><div className="w-10 h-10 border-2 border-primary-500 border-t-transparent rounded-full animate-spin" /></div>;

  return (
    <div className="space-y-6">
      <div>
        <h1 className="page-title">Company Prep</h1>
        <p className="text-slate-400">Prepare for company-specific interviews with curated questions and tips.</p>
      </div>

      {/* Search & Filter */}
      <div className="flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1">
          <FiSearch className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500" />
          <input value={search} onChange={e => setSearch(e.target.value)} className="input pl-11" placeholder="Search companies..." id="company-search" />
        </div>
        <div className="flex gap-2">
          {['All', 'Product', 'Service'].map(f => (
            <button key={f} onClick={() => setFilter(f)} className={`px-4 py-2.5 rounded-xl text-sm font-medium transition-all ${filter === f ? 'bg-primary-500/20 text-primary-300 border border-primary-500/30' : 'glass text-slate-400 border border-white/5 hover:text-slate-200'}`}>{f}</button>
          ))}
        </div>
      </div>

      {/* Company Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {filtered.map((company, i) => (
          <motion.div key={company._id || company.slug} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.05 }}
            className="card-hover cursor-pointer">
            <Link to={`/companies/${company.slug}`} className="block">
              <div className="flex items-start justify-between mb-3">
                <div className="w-12 h-12 bg-gradient-to-br from-primary-500/20 to-accent-500/20 rounded-xl flex items-center justify-center text-2xl font-bold text-white border border-white/10">
                  {company.name[0]}
                </div>
                <div className="flex flex-col items-end gap-1">
                  <span className={`badge ${difficultyColor[company.difficulty] || 'badge-primary'} text-xs`}>{company.difficulty}</span>
                  <span className={`badge ${categoryColor[company.category] || 'badge-primary'} text-xs`}>{company.category}</span>
                </div>
              </div>
              <h3 className="text-white font-semibold text-lg mb-1">{company.name}</h3>
              <p className="text-slate-400 text-sm line-clamp-2 mb-3">{company.description}</p>
              {company.avgPackage && <p className="text-primary-400 text-xs font-medium mb-3">💰 {company.avgPackage}</p>}
              <div className="flex flex-wrap gap-1.5 mb-4">
                {(company.requiredSkills || []).slice(0, 4).map(s => (
                  <span key={s} className="text-xs px-2 py-0.5 glass rounded-md text-slate-400">{s}</span>
                ))}
              </div>
              <div className="flex items-center text-primary-400 text-sm font-medium">
                Prepare Now <FiArrowRight className="ml-1" />
              </div>
            </Link>
          </motion.div>
        ))}
      </div>

      {filtered.length === 0 && (
        <div className="text-center py-16 text-slate-500">
          <p className="text-xl mb-2">No companies found</p>
          <p className="text-sm">Try a different search or filter</p>
        </div>
      )}
    </div>
  );
}
