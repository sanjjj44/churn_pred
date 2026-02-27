import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, ExternalLink, Globe, Users, TrendingUp } from 'lucide-react';

const SearchDashboard = ({ domain = 'Streaming' }) => {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const fetchPlatforms = async () => {
      setLoading(true);
      try {
        const response = await fetch(`http://localhost:8000/api/search-platforms?domain=${domain}&q=${query}`);
        const data = await response.json();
        setResults(data.results);
      } catch (error) {
        console.error('Fetch failed:', error);
      } finally {
        setLoading(false);
      }
    };

    const timer = setTimeout(fetchPlatforms, 300);
    return () => clearTimeout(timer);
  }, [domain, query]);

  const placeholderText = {
    'Streaming': 'Search Netflix, Amazon Prime, JioHotstar...',
    'E-commerce': 'Search Amazon, Flipkart, eBay...',
    'Banking': 'Search HDFC, SBI, ICICI...'
  };

  return (
    <div className="space-y-8">
      <div>
        <h2 className="text-3xl font-bold text-slate-900 dark:text-white">{domain} Platform Discovery</h2>
        <p className="text-slate-600 dark:text-gray-500 mt-1">Explore global {domain.toLowerCase()} benchmarks and historical churn datasets.</p>
      </div>

      <div className="relative max-w-2xl">
        <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500 dark:text-gray-500" size={24} />
        <input 
          type="text" 
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder={placeholderText[domain] || "Search platforms..."}
          className="w-full bg-slate-50 dark:bg-panel border border-slate-200 dark:border-panel-border text-slate-900 dark:text-white rounded-3xl pl-14 pr-6 py-4 text-lg focus:outline-none focus:border-neonPurple focus:ring-1 focus:ring-neonPurple transition-all"
        />
      </div>

      {loading ? (
        <div className="flex items-center gap-3 text-slate-600 dark:text-gray-500 italic">
          <div className="w-5 h-5 border-2 border-neonPurple border-t-transparent rounded-full animate-spin"></div>
          Scanning {domain} platforms...
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <AnimatePresence>
            {results.map((platform, idx) => (
              <motion.div 
                key={platform.name}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: idx * 0.05 }}
                className="glass-card p-6 flex flex-col gap-6 group hover:border-neonPurple/50 transition-all"
              >
                <div className="flex justify-between items-start">
                  <div 
                    className="w-12 h-12 rounded-2xl flex items-center justify-center text-white font-bold text-xl shadow-lg"
                    style={{ backgroundColor: platform.color }}
                  >
                    {platform.name[0]}
                  </div>
                  <button className="p-2 text-gray-500 hover:text-white transition-colors">
                    <ExternalLink size={20} />
                  </button>
                </div>

                <div>
                  <h4 className="text-xl font-bold text-slate-900 dark:text-white mb-1">{platform.name}</h4>
                  <div className="flex items-center gap-2 text-slate-500 dark:text-gray-500 text-sm">
                    <Globe size={14} /> {platform.region}
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4 border-t border-black/5 dark:border-white/5 pt-4">
                  <div>
                    <p className="text-[10px] uppercase font-bold text-slate-500 dark:text-gray-500 tracking-widest">Base Users</p>
                    <div className="flex items-center gap-1 font-bold text-slate-900 dark:text-white">
                      <Users size={14} className="text-neonCyan" /> {platform.users}
                    </div>
                  </div>
                  <div>
                    <p className="text-[10px] uppercase font-bold text-slate-500 dark:text-gray-500 tracking-widest">Risk Level</p>
                    <div className="flex items-center gap-1 font-bold text-emerald-600 dark:text-emerald-500">
                      <TrendingUp size={14} /> Optimal
                    </div>
                  </div>
                </div>
                
                <button className="w-full py-3 rounded-xl bg-black/5 dark:bg-white/5 border border-black/10 dark:border-white/10 font-bold text-slate-800 dark:text-white hover:bg-black/10 dark:hover:bg-white/10 transition-all text-sm">
                  Load {platform.name} Dataset
                </button>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      )}

      {results.length === 0 && !loading && (
        <div className="text-center py-20 text-slate-600 dark:text-gray-500">
          No {domain.toLowerCase()} platforms found matching "{query}"
        </div>
      )}
    </div>
  );
};

export default SearchDashboard;
