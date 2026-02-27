import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Database, Activity, AlertTriangle, ShieldCheck, PieChart, Users, ArrowRight, Trophy, Gamepad2, Tv, ShoppingCart, Landmark, Smartphone } from 'lucide-react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar, Cell, AreaChart, Area } from 'recharts';
import SimulationWorkbench from '../components/SimulationWorkbench';

const MultiPlatformAnalysis = ({ setView, setRewardContext }) => {
  const [activeTab, setActiveTab] = useState('Gaming');
  const [analysisData, setAnalysisData] = useState(null);
  const [selectedModel, setSelectedModel] = useState('XGBoost');
  const [status, setStatus] = useState('idle');

  const platforms = [
    { name: 'Gaming', icon: Gamepad2, dataset: '', description: 'Player retention, engagement drops, and microtransaction behavioral churn.' },
    { name: 'Streaming', icon: Tv, dataset: '/netflix_churn.csv', description: 'Subscriber watch-time reduction and cancelation forecasting.' },
    { name: 'E-commerce', icon: ShoppingCart, dataset: '/E_comm.csv', description: 'Cart abandonment and high-value customer purchase frequency gaps.' },
    { name: 'Banking', icon: Landmark, dataset: '/bank_with_tickets.csv', description: 'Account closure probability, support ticket frequency, and demographic risks.' },
    { name: 'Telecom', icon: Smartphone, dataset: '/data.csv', description: 'Network switching probability and contract non-renewal risks.' },
  ];

  const MetricCard = ({ icon: Icon, label, value, color }) => (
    <div className={`glass-card p-6 border-l-4 ${color} relative overflow-hidden group`}>
      <div className="absolute top-0 right-0 w-16 h-16 bg-black/5 dark:bg-white/5 rounded-bl-3xl -mr-4 -mt-4 transition-transform group-hover:scale-110"></div>
      <div className="flex justify-between items-start mb-4 relative z-10">
        <p className="text-[10px] text-slate-500 dark:text-gray-400 uppercase font-black tracking-widest">{label}</p>
        <Icon className={color.replace('border-l-', 'text-')} size={20} />
      </div>
      <h4 className="text-3xl font-black text-slate-900 dark:text-foreground relative z-10">{value}</h4>
    </div>
  );

  useEffect(() => {
    const analyzeCurrentPlatform = async () => {
      const platform = platforms.find(p => p.name === activeTab);
      if (!platform) return;

      if (!platform.dataset) {
        setStatus('idle');
        setAnalysisData(null);
        return;
      }

      setStatus('loading');
      setAnalysisData(null);
      
      try {
        const response = await fetch(platform.dataset);
        if (!response.ok) throw new Error('Dataset not found');
        const blob = await response.blob();
        
        const formData = new FormData();
        formData.append('file', blob, platform.dataset.replace('/', ''));

        const uploadResponse = await fetch('http://localhost:8000/api/upload-dataset', {
          method: 'POST',
          body: formData,
        });

        if (uploadResponse.ok) {
          const result = await uploadResponse.json();
          setAnalysisData(result.data);
          const best = Object.entries(result.data.models).find(([_, stats]) => stats.is_best);
          if (best) setSelectedModel(best[0]);
          else setSelectedModel('XGBoost');
          setStatus('success');
        } else {
          setStatus('error');
        }
      } catch (error) {
        console.error('Analysis failed:', error);
        setStatus('error');
      }
    };

    analyzeCurrentPlatform();
  }, [activeTab]);

  return (
    <div className="space-y-8 pb-32">
      <div className="flex flex-col flex-wrap md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h2 className="text-4xl font-black text-slate-900 dark:text-foreground tracking-tight flex items-center gap-3">
             <div className="w-2 h-8 bg-emerald-500 rounded-full shadow-[0_0_10px_rgba(16,185,129,0.5)]"></div>
             Multi-Platform Analysis
          </h2>
          <p className="text-slate-600 dark:text-gray-500 mt-2 font-medium">Domain-specific risk assessment and behavioral analytics matrices.</p>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex gap-4 overflow-x-auto pb-4 scrollbar-hide">
        {platforms.map((platform) => {
          const Icon = platform.icon;
          const isActive = activeTab === platform.name;
          return (
            <button
              key={platform.name}
              onClick={() => setActiveTab(platform.name)}
              className={`flex-shrink-0 px-6 py-4 rounded-2xl font-black text-xs uppercase tracking-widest transition-all relative flex flex-col items-center gap-3 ${
                isActive 
                  ? 'bg-emerald-600 dark:bg-emerald-500 text-white dark:text-black shadow-xl shadow-emerald-500/30 ring-2 ring-emerald-600/20 dark:ring-white/20' 
                  : 'glass-card text-slate-500 hover:text-emerald-600 dark:text-gray-400 dark:hover:text-emerald-500'
              }`}
            >
              <Icon size={24} />
              {platform.name}
            </button>
          )
        })}
      </div>

      <div className="glass-panel p-6 border-emerald-500/30">
        <h3 className="text-xl font-bold text-emerald-600 dark:text-emerald-500 mb-2">{activeTab} Intelligence</h3>
        <p className="text-slate-600 dark:text-gray-400 text-sm">{platforms.find(p => p.name === activeTab)?.description}</p>
      </div>

      {status === 'loading' && (
        <div className="glass-panel p-20 flex flex-col items-center justify-center text-emerald-500 gap-6">
           <Activity size={64} className="animate-pulse" />
           <p className="text-xl font-black uppercase tracking-widest text-slate-900 dark:text-foreground">Extracting {activeTab} Telemetry...</p>
        </div>
      )}

      {status === 'error' && (
        <div className="glass-panel p-16 flex flex-col items-center justify-center text-red-500 border-red-500/30">
          <AlertTriangle size={64} className="mb-4" />
          <p className="text-2xl font-bold text-slate-900 dark:text-foreground">Analysis Failed</p>
          <p className="text-slate-600 dark:text-gray-500 mt-2 mb-6 text-center">Unable to process the localized {activeTab} dataset configuration.</p>
        </div>
      )}

      {status === 'success' && analysisData && (
        <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} className="space-y-8">
          
          {/* Data Health Overview */}
          {analysisData.overview_analytics && (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8 mt-4">
               <div className="glass-panel p-6 border-slate-200 dark:border-white/10 flex items-center gap-4 hover:border-blue-500/30 transition-colors cursor-default">
                  <div className="bg-blue-500/10 text-blue-600 dark:text-blue-500 p-3 rounded-xl"><Database size={24} /></div>
                  <div>
                    <p className="text-[10px] text-slate-500 dark:text-gray-400 uppercase tracking-widest font-black">Data Dimensions</p>
                    <p className="text-2xl font-black text-slate-900 dark:text-white uppercase">
                       {analysisData.overview_analytics.data_health.rows.toLocaleString()} <span className="text-xs font-bold text-slate-500 tracking-widest">Rows</span>
                    </p>
                  </div>
               </div>
               <div className="glass-panel p-6 border-slate-200 dark:border-white/10 flex items-center gap-4 hover:border-purple-500/30 transition-colors cursor-default">
                  <div className="bg-purple-500/10 text-purple-600 dark:text-purple-500 p-3 rounded-xl"><ShieldCheck size={24} /></div>
                  <div>
                    <p className="text-[10px] text-slate-500 dark:text-gray-400 uppercase tracking-widest font-black">Cleansing Report</p>
                    <p className="text-2xl font-black text-slate-900 dark:text-white uppercase">
                       {analysisData.overview_analytics.data_health.duplicate_records_count} <span className="text-xs font-bold text-slate-500 tracking-widest">Dupes Removed</span>
                    </p>
                  </div>
               </div>
               <div className="glass-panel p-6 border-slate-200 dark:border-white/10 flex items-center gap-4 hover:border-red-500/30 transition-colors cursor-default">
                  <div className="bg-red-500/10 text-red-600 dark:text-red-500 p-3 rounded-xl"><Users size={24} /></div>
                  <div>
                    <p className="text-[10px] text-slate-500 dark:text-gray-400 uppercase tracking-widest font-black">Global Baseline Risk</p>
                    <p className="text-2xl font-black text-slate-900 dark:text-white uppercase">
                       {analysisData.overview_analytics.data_health.class_imbalance_churn_pct}% <span className="text-xs font-bold text-slate-500 tracking-widest">Exit Rate</span>
                    </p>
                  </div>
               </div>
            </div>
          )}

          {/* Critical Highlights */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
             <div className="glass-card p-8 border-l-4 border-l-emerald-500 relative overflow-hidden group hover:border-l-emerald-400">
                <div className="absolute top-0 right-0 w-32 h-32 bg-black/5 dark:bg-emerald-500/5 rounded-bl-full -mr-4 -mt-4 transition-transform group-hover:scale-110"></div>
                <div className="relative z-10 flex gap-6 items-center">
                    <div className="p-4 bg-emerald-500/10 text-emerald-600 dark:text-emerald-500 rounded-3xl">
                        <AlertTriangle size={32} />
                    </div>
                    <div>
                        <p className="text-xs text-slate-500 dark:text-gray-400 uppercase font-black tracking-widest mb-1">Top 10% Risk Identifiers</p>
                        <h4 className="text-4xl font-black text-slate-900 dark:text-foreground">{analysisData.top_risk_customers.length}</h4>
                        <p className="text-sm text-emerald-600 dark:text-emerald-500 font-bold mt-2">Critical Intervention Required</p>
                    </div>
                </div>
             </div>

             <div className="glass-card p-8 border-l-4 border-l-green-500 relative overflow-hidden group hover:border-l-green-400">
                <div className="absolute top-0 right-0 w-32 h-32 bg-black/5 dark:bg-green-500/5 rounded-bl-full -mr-4 -mt-4 transition-transform group-hover:scale-110"></div>
                <div className="relative z-10 flex gap-6 items-center">
                    <div className="p-4 bg-green-500/10 text-green-600 dark:text-green-500 rounded-3xl">
                        <PieChart size={32} />
                    </div>
                    <div>
                        <p className="text-xs text-slate-500 dark:text-gray-400 uppercase font-black tracking-widest mb-1">Churn Capture Efficiency</p>
                        <h4 className="text-4xl font-black text-slate-900 dark:text-foreground">{(analysisData.models[selectedModel].recall * 100).toFixed(1)}%</h4>
                        <p className="text-sm text-green-600 dark:text-green-500 font-bold mt-2">Exceeds 40% Minimum Target</p>
                    </div>
                </div>
             </div>
          </div>

          <div className="flex gap-2 overflow-x-auto pb-4 scrollbar-hide">
            {Object.entries(analysisData.models).map(([modelName, stats]) => (
              <button
                key={modelName}
                onClick={() => setSelectedModel(modelName)}
                className={`flex-shrink-0 px-6 py-4 rounded-2xl font-black text-xs uppercase tracking-widest transition-all relative group ${
                  selectedModel === modelName 
                    ? 'bg-emerald-600 text-white shadow-xl shadow-emerald-600/30 ring-2 ring-emerald-600/20 dark:ring-white/20' 
                    : 'bg-black/5 dark:bg-white/5 text-slate-500 dark:text-gray-500 hover:text-slate-900 dark:hover:text-gray-300 hover:bg-black/10 dark:hover:bg-white/10'
                }`}
              >
                <div className="flex flex-col items-center gap-1">
                  {stats.is_best && (
                    <span className="flex items-center gap-1 text-[9px] font-black bg-yellow-400 text-black px-3 py-1 rounded-full absolute -top-3 shadow-[0_0_15px_rgba(250,204,21,0.6)]">
                       <Trophy size={10} fill="currentColor" /> OPTIMAL
                    </span>
                  )}
                  {modelName}
                </div>
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <MetricCard icon={Users} label="Analyzed Assets" value={analysisData.total_users.toLocaleString()} color="border-l-blue-500" />
            <MetricCard icon={Activity} label="Confidence Score" value={`${(analysisData.models[selectedModel].accuracy * 100).toFixed(1)}%`} color="border-l-green-500" />
            <MetricCard icon={PieChart} label="AUC-ROC Score" value={analysisData.models[selectedModel].auc_roc} color="border-l-purple-500" />
            <MetricCard icon={ShieldCheck} label="Recall Threshold" value={analysisData.models[selectedModel].recall} color="border-l-teal-400" />
          </div>

           <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <div className="glass-panel p-8">
              <h4 className="text-xl font-black mb-8 flex items-center gap-3 text-slate-900 dark:text-foreground">
                <div className="w-1 h-5 bg-emerald-600"></div> Behavioral Influence Metrics
              </h4>
              <div className="h-[300px]">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart layout="vertical" data={analysisData.models[selectedModel].metrics.feature_importance}>
                    <XAxis type="number" hide />
                    <YAxis dataKey="feature" type="category" width={150} axisLine={false} tickLine={false} tick={{ fill: '#10b981', fontSize: 10, fontWeight: 700 }} />
                    <Tooltip cursor={{ fill: 'rgba(16,185,129,0.05)' }} contentStyle={{backgroundColor: 'var(--panel-color)', color: 'var(--foreground)', borderRadius: '12px', border: '1px solid #10b981'}} />
                    <Bar dataKey="value" radius={[0, 4, 4, 0]}>
                      {analysisData.models[selectedModel].metrics.feature_importance.map((_, index) => (
                        <Cell key={`cell-${index}`} fill={index === 0 ? '#10b981' : '#064e3b'} />
                      ))}
                    </Bar>
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>

            <div className="glass-panel p-8">
              <h4 className="text-xl font-black mb-8 flex items-center gap-3 text-slate-900 dark:text-foreground">
                <div className="w-1 h-5 bg-emerald-500"></div> Receiver Operating Characteristic
              </h4>
              <div className="h-[300px]">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={analysisData.models[selectedModel].metrics.roc_curve}>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="rgba(16,185,129,0.05)" />
                    <XAxis dataKey="fpr" tick={{ fill: '#10b981', fontSize: 10 }} tickLine={false} />
                    <YAxis tick={{ fill: '#10b981', fontSize: 10 }} tickLine={false} />
                    <Tooltip contentStyle={{ backgroundColor: 'var(--panel-color)', color: 'var(--foreground)', borderRadius: '12px', border: '1px solid #10b981' }} />
                    <Area type="monotone" dataKey="tpr" stroke="#10b981" fillOpacity={0.2} fill="#10b981" />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </div>
          </div>

          {analysisData.top_risk_customers && analysisData.top_risk_customers.length > 0 && (
            <div className="space-y-8 mt-12 pb-8">
              <h3 className="text-2xl font-black text-slate-900 dark:text-foreground flex items-center gap-3 italic">
                <AlertTriangle className="text-emerald-600 dark:text-emerald-500 shadow-[0_0_10px_rgba(16,185,129,0.5)]" fill="currentColor" />
                Top 10% High-Risk Active Users
              </h3>
              <div className="glass-panel overflow-hidden border-emerald-500/30">
                 <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse">
                       <thead>
                          <tr className="bg-emerald-500/10 border-b border-emerald-900/50">
                             <th className="p-4 text-xs uppercase tracking-widest text-emerald-600 dark:text-emerald-500 font-black">User ID</th>
                             <th className="p-4 text-xs uppercase tracking-widest text-emerald-600 dark:text-emerald-500 font-black">Risk Severity</th>
                             <th className="p-4 text-xs uppercase tracking-widest text-emerald-600 dark:text-emerald-500 font-black">Primary Churn Drivers</th>
                             <th className="p-4 text-xs uppercase tracking-widest text-emerald-600 dark:text-emerald-500 font-black text-right">Action Required</th>
                          </tr>
                       </thead>
                       <tbody>
                          {analysisData.top_risk_customers.slice(0, 10).map((customer, idx) => (
                             <tr key={idx} className="border-b border-emerald-900/10 dark:border-emerald-900/20 hover:bg-emerald-50 dark:hover:bg-emerald-900/20 transition-colors group">
                                <td className="p-4 font-bold text-slate-900 dark:text-foreground font-mono">{customer.id}</td>
                                <td className="p-4">
                                   <div className="flex items-center gap-4">
                                      <span className="font-black text-lg text-emerald-600 dark:text-emerald-500">{(customer.risk_score * 100).toFixed(1)}%</span>
                                      <div className="w-32 h-1.5 bg-slate-200 dark:bg-gray-800 rounded-full overflow-hidden hidden sm:block">
                                         <div className="h-full bg-gradient-to-r from-emerald-500 to-green-600 shadow-[0_0_10px_rgba(34,197,94,0.8)]" style={{ width: `${customer.risk_score * 100}%` }}></div>
                                      </div>
                                   </div>
                                </td>
                                <td className="p-4">
                                     <p className="text-xs text-slate-600 dark:text-gray-400 font-mono bg-slate-100 dark:bg-black/50 p-2 rounded border border-emerald-200 dark:border-emerald-900/30 inline-block">
                                        {customer.reason || 'Processing telemetry...'}
                                     </p>
                                 </td>
                                <td className="p-4 text-right">
                                   <button className="text-[10px] uppercase font-bold tracking-widest text-emerald-600 dark:text-emerald-500 bg-emerald-100 dark:bg-emerald-950/50 px-4 py-1.5 rounded-full hover:bg-emerald-600 hover:text-white transition-colors group-hover:shadow-[0_0_15px_rgba(16,185,129,0.5)] border border-emerald-200 dark:border-emerald-900/50">
                                      Execute Playbook
                                   </button>
                                </td>
                             </tr>
                          ))}
                       </tbody>
                    </table>
                 </div>
              </div>
            </div>
          )}

          {/* Reward System Section */}
          {analysisData.top_loyal_customers && analysisData.top_loyal_customers.length > 0 && (
            <div className="space-y-8 mt-12 pb-32">
              <h3 className="text-2xl font-black text-slate-900 dark:text-foreground flex items-center gap-3 italic">
                <Trophy className="text-yellow-500 shadow-[0_0_10px_rgba(234,179,8,0.5)]" fill="currentColor" />
                Top 10 Loyal Assets (Reward System)
              </h3>
              <div className="glass-panel overflow-hidden border-yellow-500/30">
                 <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse">
                       <thead>
                          <tr className="bg-yellow-500/10 border-b border-yellow-900/50">
                             <th className="p-4 text-xs uppercase tracking-widest text-yellow-600 dark:text-yellow-500 font-black">User ID</th>
                             <th className="p-4 text-xs uppercase tracking-widest text-yellow-600 dark:text-yellow-500 font-black">Loyalty Health</th>
                             <th className="p-4 text-xs uppercase tracking-widest text-yellow-600 dark:text-yellow-500 font-black">Positive Vectors</th>
                             <th className="p-4 text-xs uppercase tracking-widest text-yellow-600 dark:text-yellow-500 font-black text-right">Loyalty Program</th>
                          </tr>
                       </thead>
                       <tbody>
                          {analysisData.top_loyal_customers.map((customer, idx) => (
                             <tr key={idx} className="border-b border-yellow-900/10 dark:border-yellow-900/20 hover:bg-yellow-50 dark:hover:bg-yellow-900/10 transition-colors group">
                                <td className="p-4 font-bold text-slate-900 dark:text-foreground font-mono">{customer.id}</td>
                                <td className="p-4">
                                   <div className="flex items-center gap-4">
                                      <span className="font-black text-lg text-yellow-600 dark:text-yellow-500">{(customer.loyalty_score * 100).toFixed(1)}%</span>
                                      <div className="w-32 h-1.5 bg-slate-200 dark:bg-gray-800 rounded-full overflow-hidden hidden sm:block">
                                         <div className="h-full bg-gradient-to-r from-yellow-400 to-yellow-600 shadow-[0_0_10px_rgba(234,179,8,0.4)]" style={{ width: `${customer.loyalty_score * 100}%` }}></div>
                                      </div>
                                   </div>
                                </td>
                                <td className="p-4">
                                   <p className="text-[10px] text-slate-600 dark:text-gray-400 font-bold bg-yellow-500/5 px-3 py-1.5 rounded-lg border border-yellow-500/10 inline-block">
                                      {customer.reason}
                                   </p>
                                </td>
                                <td className="p-4 text-right">
                                   <button 
                                     onClick={() => {
                                       if (setRewardContext) setRewardContext(activeTab);
                                       if (setView) setView('rewards');
                                     }}
                                     className="text-[10px] uppercase font-black tracking-widest text-yellow-700 dark:text-yellow-500 bg-yellow-400/20 px-5 py-2 rounded-full hover:bg-yellow-400 hover:text-black transition-all group-hover:shadow-[0_0_15px_rgba(234,179,8,0.5)] border border-yellow-500/30">
                                      Issue Reward
                                   </button>
                                </td>
                             </tr>
                          ))}
                       </tbody>
                    </table>
                 </div>
              </div>
            </div>
          )}

          <SimulationWorkbench />
          
        </motion.div>
      )}
    </div>
  );
};

export default MultiPlatformAnalysis;
