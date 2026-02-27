import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Upload, FileText, CheckCircle2, AlertTriangle, TrendingDown, 
  Users, Download, ArrowRight, Activity, Percent, BarChart3, PieChart,
  Cpu, Zap, Database, Layers, ShieldCheck, Trophy, Sparkles
} from 'lucide-react';
import { 
  LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, 
  BarChart, Bar, Cell, AreaChart, Area
} from 'recharts';
import FileUpload from '../components/FileUpload';
import SimulationWorkbench from '../components/SimulationWorkbench';

const ChurnRisk = () => {
  const [analysisData, setAnalysisData] = useState(null);
  const [selectedModel, setSelectedModel] = useState('XGBoost');
  const [showToast, setShowToast] = useState(false);
  useEffect(() => {
    if (analysisData) {
      setShowToast(true);
      const timer = setTimeout(() => setShowToast(false), 5000);
      return () => clearTimeout(timer);
    }
  }, [analysisData]);

  const MetricCard = ({ icon: Icon, label, value, color }) => (
    <div className={`glass-card p-6 border-l-4 ${color} relative overflow-hidden group`}>
      <div className="absolute top-0 right-0 w-16 h-16 bg-black/5 dark:bg-white/5 rounded-bl-3xl -mr-4 -mt-4 transition-transform group-hover:scale-110"></div>
      <div className="flex justify-between items-start mb-4 relative z-10">
        <p className="text-[10px] text-slate-500 dark:text-gray-400 uppercase font-black tracking-widest">{label}</p>
        <Icon className={color.replace('border-l-', 'text-')} size={20} />
      </div>
      <h4 className="text-3xl font-black text-foreground relative z-10">{value}</h4>
    </div>
  );

  return (
    <div className="space-y-8 pb-32">
      {/* Floating Notification */}
      <AnimatePresence>
        {showToast && (
          <motion.div 
            initial={{ y: -100, x: '-50%', opacity: 0 }}
            animate={{ y: 20, x: '-50%', opacity: 1 }}
            exit={{ y: -100, x: '-50%', opacity: 0 }}
            className="fixed top-0 left-1/2 z-50 bg-emerald-600 text-white px-8 py-4 rounded-2xl shadow-2xl flex items-center gap-4 font-black border border-white/20"
          >
            <Sparkles size={24} />
            <div className="flex flex-col">
              <span className="text-[10px] uppercase tracking-tighter opacity-80">System Alert</span>
              <span className="text-sm">DATASET ANALYZED SUCCESSFULLY</span>
            </div>
            <div className="w-1 h-8 bg-white/20 ml-2"></div>
            <CheckCircle2 size={24} />
          </motion.div>
        )}
      </AnimatePresence>

      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h2 className="text-4xl font-black text-slate-900 dark:text-foreground tracking-tight flex items-center gap-3">
             <div className="w-2 h-8 bg-emerald-600 rounded-full shadow-[0_0_10px_rgba(16,185,129,0.5)]"></div>
             Churn Risk Engine v4.0
          </h2>
          <p className="text-slate-600 dark:text-gray-500 mt-2 font-medium">Multi-algorithm predictive suite with advanced data sanitization.</p>
        </div>
        {analysisData && (
          <button 
            onClick={() => setAnalysisData(null)}
            className="text-xs font-bold bg-emerald-600 text-white px-6 py-2 rounded-full border border-emerald-600/30 transition-all uppercase tracking-widest shadow-lg shadow-emerald-600/20"
          >
            Reset Analysis
          </button>
        )}
      </div>

      {!analysisData ? (
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="glass-panel p-16 relative overflow-hidden"
        >
          <div className="absolute top-0 right-0 w-64 h-64 bg-emerald-600/5 rounded-full blur-3xl -mr-32 -mt-32"></div>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center relative z-10">
            <div className="space-y-8">
              <div className="inline-flex p-4 rounded-3xl bg-emerald-600/10 text-emerald-500 shadow-[0_0_15px_rgba(16,185,129,0.3)]">
                <Cpu size={40} />
              </div>
              <h3 className="text-3xl font-black text-slate-900 dark:text-foreground">Advanced Intelligence Core</h3>
              <p className="text-slate-600 dark:text-gray-400 leading-relaxed text-lg">
                Upload your localized dataset configuration files for autonomous cleaning, feature normalization, and multi-model analysis pipelines.
              </p>
              <div className="grid grid-cols-2 gap-4">
                 <div className="flex items-center gap-3 text-sm text-slate-600 dark:text-gray-500 font-bold">
                    <ShieldCheck className="text-emerald-500" size={18} /> Duplicates Removed
                 </div>
                 <div className="flex items-center gap-3 text-sm text-slate-600 dark:text-gray-500 font-bold">
                    <Layers className="text-emerald-500" size={18} /> Normalization Active
                 </div>
              </div>
            </div>
            <div className="glass-card p-10 border-emerald-600/20">
              <FileUpload onUploadSuccess={(result) => {
                setAnalysisData(result.data);
                // Find best model
                const best = Object.entries(result.data.models).find(([_, stats]) => stats.is_best);
                if (best) setSelectedModel(best[0]);
              }} />
            </div>
          </div>
        </motion.div>
      ) : (
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          className="space-y-8"
        >
          {/* Data Prep Status */}
          <div className="glass-panel p-6 border-t-2 border-emerald-600 flex flex-wrap items-center justify-between gap-6">
            <div className="flex items-center gap-4">
               <div className="p-3 bg-emerald-600/10 rounded-2xl text-emerald-500">
                  <Zap size={24} />
               </div>
               <div>
                  <p className="text-[10px] text-gray-500 uppercase font-black">Preparation Status</p>
                  <p className="text-sm font-bold text-foreground">Data Sanitization Complete</p>
               </div>
            </div>
            <div className="flex gap-10">
               <div className="text-center md:text-left">
                  <p className="text-[10px] text-slate-500 dark:text-gray-500 uppercase font-bold">Duplicates</p>
                  <p className="text-lg font-black text-emerald-600 dark:text-emerald-500">-{analysisData.preprocessing.duplicates_removed}</p>
               </div>
               <div className="text-center md:text-left">
                  <p className="text-[10px] text-slate-500 dark:text-gray-500 uppercase font-bold">Normalization</p>
                  <p className="text-lg font-black text-slate-900 dark:text-foreground">Min-Max Scaling</p>
               </div>
               <div className="hidden sm:block text-center md:text-left">
                  <p className="text-[10px] text-slate-500 dark:text-gray-500 uppercase font-bold">Source ID</p>
                  <p className="text-lg font-black text-slate-900 dark:text-foreground">{analysisData.filename.length > 15 ? analysisData.filename.substring(0, 15)+'...' : analysisData.filename}</p>
               </div>
            </div>
          </div>

          {/* Data Health Overview */}
          {analysisData.overview_analytics && (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8 mt-4">
               <div className="glass-panel p-6 border-slate-200 dark:border-white/10 flex items-center gap-4 hover:border-emerald-500/30 transition-colors cursor-default">
                  <div className="bg-emerald-500/10 text-emerald-600 dark:text-emerald-500 p-3 rounded-xl"><Database size={24} /></div>
                  <div>
                    <p className="text-[10px] text-slate-500 dark:text-gray-400 uppercase tracking-widest font-black">Data Dimensions</p>
                    <p className="text-2xl font-black text-slate-900 dark:text-white uppercase">
                       {analysisData.overview_analytics.data_health.rows.toLocaleString()} <span className="text-xs font-bold text-slate-500 tracking-widest">Rows</span>
                    </p>
                  </div>
               </div>
               <div className="glass-panel p-6 border-slate-200 dark:border-white/10 flex items-center gap-4 hover:border-green-500/30 transition-colors cursor-default">
                  <div className="bg-green-500/10 text-green-600 dark:text-green-500 p-3 rounded-xl"><ShieldCheck size={24} /></div>
                  <div>
                    <p className="text-[10px] text-slate-500 dark:text-gray-400 uppercase tracking-widest font-black">Cleansing Report</p>
                    <p className="text-2xl font-black text-slate-900 dark:text-white uppercase">
                       {analysisData.overview_analytics.data_health.duplicate_records_count} <span className="text-xs font-bold text-slate-500 tracking-widest">Dupes Removed</span>
                    </p>
                  </div>
               </div>
               <div className="glass-panel p-6 border-slate-200 dark:border-white/10 flex items-center gap-4 hover:border-teal-500/30 transition-colors cursor-default">
                  <div className="bg-teal-500/10 text-teal-600 dark:text-teal-500 p-3 rounded-xl"><Users size={24} /></div>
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
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8 mt-4">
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

          {/* Model Selector */}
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
                       <Trophy size={10} fill="currentColor" /> BEST MODEL
                    </span>
                  )}
                  {modelName}
                </div>
              </button>
            ))}
          </div>

          {/* Metrics based on Selected Model */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <MetricCard icon={Users} label="Total Assets" value={analysisData.total_users.toLocaleString()} color="border-l-emerald-600" />
            <MetricCard icon={Activity} label="Model Accuracy" value={`${(analysisData.models[selectedModel].accuracy * 100).toFixed(1)}%`} color="border-l-emerald-500" />
            <MetricCard icon={PieChart} label="AUC-ROC Score" value={analysisData.models[selectedModel].auc_roc} color="border-l-green-500" />
            <MetricCard icon={ShieldCheck} label="Recall Threshold" value={analysisData.models[selectedModel].recall} color="border-l-emerald-400" />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Feature Importance - Dynamic */}
            <div className="glass-panel p-8">
              <h4 className="text-xl font-black mb-8 flex items-center gap-3 text-slate-900 dark:text-foreground">
                <div className="w-1 h-5 bg-emerald-600"></div>
                Algorithmic Drivers
              </h4>
              <div className="h-[300px]">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart layout="vertical" data={analysisData.models[selectedModel].metrics.feature_importance}>
                    <XAxis type="number" hide />
                    <YAxis dataKey="feature" type="category" width={150} axisLine={false} tickLine={false} tick={{ fill: '#94a3b8', fontSize: 10, fontWeight: 700 }} />
                    <Tooltip 
                      cursor={{ fill: 'rgba(16,185,129,0.05)' }} 
                      content={({ active, payload }) => {
                        if (active && payload && payload.length) {
                          return (
                            <div className="bg-slate-50 dark:bg-panel border border-emerald-500/20 p-4 shadow-2xl rounded-2xl">
                              <p className="text-[10px] text-slate-500 dark:text-gray-500 uppercase font-black mb-2">{payload[0].payload.feature}</p>
                              <div className="flex items-end gap-3">
                                <span className="text-2xl font-black text-slate-900 dark:text-white">{payload[0].payload.count}</span>
                                <span className="text-xs text-emerald-500 font-bold mb-1">({(payload[0].payload.value * 100).toFixed(1)}%)</span>
                              </div>
                            </div>
                          );
                        }
                        return null;
                      }}
                    />
                    <Bar dataKey="value" radius={[0, 4, 4, 0]}>
                      {analysisData.models[selectedModel].metrics.feature_importance.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={index === 0 ? '#10b981' : '#064e3b'} />
                      ))}
                    </Bar>
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>

            {/* ROC Curve - Dynamic */}
            <div className="glass-panel p-8">
              <h4 className="text-xl font-black mb-8 flex items-center gap-3 text-foreground">
                <div className="w-1 h-5 bg-emerald-600"></div>
                Gain Curvature Score
              </h4>
              <div className="h-[300px]">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={analysisData.models[selectedModel].metrics.roc_curve}>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="rgba(16,185,129,0.05)" />
                    <XAxis dataKey="fpr" tick={{ fill: '#94a3b8', fontSize: 10 }} tickLine={false} />
                    <YAxis tick={{ fill: '#94a3b8', fontSize: 10 }} tickLine={false} />
                    <Tooltip contentStyle={{ backgroundColor: 'var(--panel-color)', color: 'var(--foreground)', borderRadius: '12px', border: '1px solid #10b981' }} />
                    <Area type="monotone" dataKey="tpr" stroke="#10b981" fillOpacity={0.2} fill="#10b981" />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </div>
          </div>

          {/* Playbooks with Green Theme */}
          <div className="space-y-8">
            <h3 className="text-2xl font-black text-foreground flex items-center gap-3 italic">
              <Zap className="text-emerald-600 shadow-[0_0_10px_rgba(16,185,129,0.5)]" fill="currentColor" />
              Intelligence Protocols
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {analysisData.playbooks.map((pb, i) => (
                <div key={i} className="glass-card p-8 group border-t-4 border-emerald-900 hover:border-emerald-600 transition-all">
                   <div className="mb-6 flex justify-between items-center">
                      <span className="text-[9px] font-black px-3 py-1 bg-emerald-100 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-500 rounded-full tracking-tighter uppercase">
                         {pb.impact} Impact
                      </span>
                      <ArrowRight className="text-emerald-600 dark:text-emerald-900 group-hover:text-emerald-500 transition-colors" />
                   </div>
                   <p className="text-[10px] text-slate-500 dark:text-gray-500 uppercase font-black mb-2">Target Segment</p>
                   <p className="text-md font-bold text-slate-900 dark:text-foreground mb-6 leading-tight">{pb.trigger}</p>
                   <p className="text-[10px] text-slate-500 dark:text-gray-500 uppercase font-black mb-2">Counter-Measure</p>
                   <p className="text-sm text-slate-600 dark:text-gray-500 leading-relaxed group-hover:text-slate-900 dark:group-hover:text-gray-400 transition-colors">{pb.strategy}</p>
                </div>
              ))}
            </div>
          </div>
          
          {/* Top 10% High-Risk Customers Table */}
          {analysisData.top_risk_customers && analysisData.top_risk_customers.length > 0 && (
            <div className="space-y-8 mt-12 pb-8">
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <h3 className="text-2xl font-black text-foreground flex items-center gap-3 italic">
                  <AlertTriangle className="text-emerald-600 shadow-[0_0_10px_rgba(16,185,129,0.5)]" fill="currentColor" />
                  Top 10% High-Risk Active Assets
                </h3>
                <div className="bg-emerald-500/10 border border-emerald-500/20 px-6 py-3 rounded-full flex items-center gap-3">
                   <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></div>
                   <p className="text-sm font-bold text-slate-900 dark:text-white">
                     Identified <span className="text-emerald-600 dark:text-emerald-500 text-lg font-black mx-1">{analysisData.top_risk_customers.length}</span> Critical Users in Top 10% Segment
                   </p>
                </div>
              </div>
              <div className="glass-panel overflow-hidden border-emerald-600/30">
                 <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse">
                       <thead>
                          <tr className="bg-emerald-600/10 border-b border-emerald-900/50">
                             <th className="p-4 text-xs uppercase tracking-widest text-emerald-500 font-black">Asset ID</th>
                             <th className="p-4 text-xs uppercase tracking-widest text-emerald-500 font-black">Risk Severity</th>
                             <th className="p-4 text-xs uppercase tracking-widest text-emerald-500 font-black">Primary Churn Drivers</th>
                             <th className="p-4 text-xs uppercase tracking-widest text-emerald-500 font-black text-right">Action Required</th>
                          </tr>
                       </thead>
                       <tbody>
                          {analysisData.top_risk_customers.slice(0, 10).map((customer, idx) => (
                             <tr key={idx} className="border-b border-emerald-900/10 dark:border-emerald-900/20 hover:bg-emerald-900/5 dark:hover:bg-emerald-900/20 transition-colors group">
                                <td className="p-4 font-bold text-slate-900 dark:text-foreground font-mono">{customer.id}</td>
                                <td className="p-4">
                                   <div className="flex items-center gap-4">
                                      <span className="font-black text-lg text-emerald-600 dark:text-emerald-500">{(customer.risk_score * 100).toFixed(1)}%</span>
                                      <div className="w-32 h-1.5 bg-slate-200 dark:bg-gray-800 rounded-full overflow-hidden hidden sm:block">
                                         <div className="h-full bg-gradient-to-r from-emerald-500 to-emerald-600 shadow-[0_0_10px_rgba(16,185,129,0.8)]" style={{ width: `${customer.risk_score * 100}%` }}></div>
                                      </div>
                                   </div>
                                </td>
                                <td className="p-4">
                                      <p className="text-[10px] text-slate-600 dark:text-gray-400 font-mono bg-emerald-500/5 px-2 py-1.5 rounded-lg border border-emerald-500/10 inline-block">
                                         {customer.reason || 'Processing telemetry...'}
                                      </p>
                                 </td>
                                 <td className="p-4 text-right">
                                   <button className="text-[10px] uppercase font-bold tracking-widest text-emerald-500 bg-emerald-950/50 px-4 py-1.5 rounded-full hover:bg-emerald-600 hover:text-white transition-colors group-hover:shadow-[0_0_15px_rgba(16,185,129,0.5)] border border-emerald-900/50">
                                      Initiate Protocol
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
                             <th className="p-4 text-xs uppercase tracking-widest text-yellow-600 dark:text-yellow-500 font-black">Asset ID</th>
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
                                       if (setRewardContext) setRewardContext('Streaming');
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

export default ChurnRisk;

