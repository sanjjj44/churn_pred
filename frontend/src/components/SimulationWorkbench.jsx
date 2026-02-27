import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Calculator, Target, Briefcase, ChevronRight, DollarSign, Users, Activity, Play } from 'lucide-react';

const SimulationWorkbench = () => {
  const [roiParams, setRoiParams] = useState({ avg_revenue: 500, offer_cost: 50, churn_reduction_pct: 30 });
  const [abParams, setAbParams] = useState({ churn_reduction_pct: 30 });
  const [portfolioParams, setPortfolioParams] = useState({ budget: 50000 });

  const [roiResult, setRoiResult] = useState(null);
  const [abResult, setAbResult] = useState(null);
  const [portfolioResult, setPortfolioResult] = useState(null);
  const [loading, setLoading] = useState(null);

  const runSimulation = async (type, endpoint, payload) => {
    setLoading(type);
    try {
      const resp = await fetch(`http://localhost:8000/api/${endpoint}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });
      if (resp.ok) {
        const data = await resp.json();
        if (type === 'roi') setRoiResult(data);
        if (type === 'ab') setAbResult(data);
        if (type === 'portfolio') setPortfolioResult(data);
      }
    } catch (e) {
      console.error(e);
    }
    setLoading(null);
  };

  return (
    <div className="space-y-8 mt-12 pb-16">
      <h3 className="text-3xl font-black text-slate-900 dark:text-foreground flex items-center gap-3">
        <Calculator className="text-emerald-500 shadow-[0_0_10px_rgba(16,185,129,0.5)]" size={32} />
        Advanced Simulation Workbench
      </h3>
      <p className="text-slate-600 dark:text-gray-400 font-medium max-w-3xl">
        Interactively simulate financial strategies and A/B test splits against the identified high-risk customer arrays.
      </p>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        
        {/* ROI SIMULATION */}
        <div className="glass-card p-8 border-t-4 border-t-emerald-500">
          <div className="flex justify-between items-center bg-black/5 dark:bg-white/5 p-4 rounded-2xl mb-6">
             <div className="flex items-center gap-3">
                <div className="p-3 bg-emerald-500/20 text-emerald-600 dark:text-emerald-500 rounded-xl">
                   <DollarSign size={24} />
                </div>
                <h4 className="text-xl font-bold dark:text-white">ROI Forecaster</h4>
             </div>
             <button 
                onClick={() => runSimulation('roi', 'roi-simulation', roiParams)}
                className="flex items-center gap-2 bg-emerald-600 hover:bg-emerald-500 text-white px-6 py-2 rounded-full font-bold shadow-lg shadow-emerald-500/20 transition-all text-sm uppercase tracking-wider"
             >
                {loading === 'roi' ? <Activity className="animate-spin" size={16} /> : <Play size={16} />} Run
             </button>
          </div>
          
          <div className="grid grid-cols-2 gap-4 mb-6">
             <div className="space-y-2">
                <label className="text-[10px] uppercase tracking-widest text-slate-500 dark:text-gray-400 font-bold">Avg Revenue ($)</label>
                <input type="number" value={roiParams.avg_revenue} onChange={e => setRoiParams({...roiParams, avg_revenue: e.target.value})} className="w-full bg-slate-100 dark:bg-black/40 border border-slate-200 dark:border-emerald-900/40 p-3 rounded-xl dark:text-white focus:outline-none focus:border-emerald-500" />
             </div>
             <div className="space-y-2">
                <label className="text-[10px] uppercase tracking-widest text-slate-500 dark:text-gray-400 font-bold">Offer Cost ($)</label>
                <input type="number" value={roiParams.offer_cost} onChange={e => setRoiParams({...roiParams, offer_cost: e.target.value})} className="w-full bg-slate-100 dark:bg-black/40 border border-slate-200 dark:border-emerald-900/40 p-3 rounded-xl dark:text-white focus:outline-none focus:border-emerald-500" />
             </div>
             <div className="space-y-2 col-span-2">
                <label className="text-[10px] uppercase tracking-widest text-slate-500 dark:text-gray-400 font-bold">Expected Efficacy Reduction (%)</label>
                <input type="number" value={roiParams.churn_reduction_pct} onChange={e => setRoiParams({...roiParams, churn_reduction_pct: e.target.value})} className="w-full bg-slate-100 dark:bg-black/40 border border-slate-200 dark:border-emerald-900/40 p-3 rounded-xl dark:text-white focus:outline-none focus:border-emerald-500" />
             </div>
          </div>

          {roiResult && (
             <motion.div initial={{opacity: 0, y: 10}} animate={{opacity: 1, y: 0}} className="bg-emerald-500/10 border border-emerald-500/20 p-6 rounded-2xl">
                <div className="grid grid-cols-2 gap-4">
                   <div>
                       <p className="text-[10px] uppercase tracking-widest text-emerald-600 dark:text-emerald-400 font-bold mb-1">Net Profit Impact</p>
                       <p className="text-3xl font-black text-slate-900 dark:text-white">${roiResult.net_profit?.toLocaleString()}</p>
                   </div>
                   <div>
                       <p className="text-[10px] uppercase tracking-widest text-emerald-600 dark:text-emerald-400 font-bold mb-1">Total ROI %</p>
                       <p className="text-3xl font-black text-slate-900 dark:text-white">{roiResult.roi_percent?.toFixed(1)}%</p>
                   </div>
                   <div className="pt-2 border-t border-emerald-500/20">
                       <p className="text-xs text-slate-600 dark:text-gray-400">Churners Saved: <strong className="dark:text-white">{roiResult.churners_saved}</strong></p>
                   </div>
                   <div className="pt-2 border-t border-emerald-500/20">
                       <p className="text-xs text-slate-600 dark:text-gray-400">Campaign Cost: <strong className="dark:text-white">${roiResult.offer_cost?.toLocaleString()}</strong></p>
                   </div>
                </div>
             </motion.div>
          )}
        </div>

        {/* AB TESTING SIMULATION */}
        <div className="glass-card p-8 border-t-4 border-t-purple-500">
           <div className="flex justify-between items-center bg-black/5 dark:bg-white/5 p-4 rounded-2xl mb-6">
             <div className="flex items-center gap-3">
                <div className="p-3 bg-purple-500/20 text-purple-600 dark:text-purple-500 rounded-xl">
                   <Target size={24} />
                </div>
                <h4 className="text-xl font-bold dark:text-white">A/B Testing Splits</h4>
             </div>
             <button 
                onClick={() => runSimulation('ab', 'ab-test', abParams)}
                className="flex items-center gap-2 bg-purple-600 hover:bg-purple-500 text-white px-6 py-2 rounded-full font-bold shadow-lg shadow-purple-500/20 transition-all text-sm uppercase tracking-wider"
             >
                {loading === 'ab' ? <Activity className="animate-spin" size={16} /> : <Play size={16} />} Run
             </button>
          </div>

          <div className="grid grid-cols-1 gap-4 mb-6">
             <div className="space-y-2">
                <label className="text-[10px] uppercase tracking-widest text-slate-500 dark:text-gray-400 font-bold">Treatment Efficacy Estimate (%)</label>
                <input type="number" value={abParams.churn_reduction_pct} onChange={e => setAbParams({...abParams, churn_reduction_pct: e.target.value})} className="w-full bg-slate-100 dark:bg-black/40 border border-slate-200 dark:border-purple-900/40 p-3 rounded-xl dark:text-white focus:outline-none focus:border-purple-500" />
             </div>
          </div>

          {abResult && (
             <motion.div initial={{opacity: 0, y: 10}} animate={{opacity: 1, y: 0}} className="bg-purple-500/10 border border-purple-500/20 p-6 rounded-2xl">
                <div className="flex gap-4 mb-4">
                   <div className="flex-1 bg-black/5 dark:bg-black/40 p-4 rounded-xl text-center border border-purple-500/10">
                       <p className="text-[10px] uppercase text-purple-600 dark:text-purple-400 font-bold">Control Group</p>
                       <p className="text-2xl font-black dark:text-white my-1">{abResult.control_churn_rate}%</p>
                       <p className="text-xs text-slate-500">{abResult.control_group_size} Users</p>
                   </div>
                   <div className="flex-1 bg-purple-500/20 p-4 rounded-xl text-center border border-purple-500/30">
                       <p className="text-[10px] uppercase text-purple-700 dark:text-purple-300 font-bold">Treatment Group</p>
                       <p className="text-2xl font-black dark:text-white my-1">{abResult.treatment_churn_rate}%</p>
                       <p className="text-xs text-slate-500">{abResult.treatment_group_size} Users</p>
                   </div>
                </div>
                <div className="text-center pt-2">
                    <span className="text-xs font-bold bg-purple-100 dark:bg-purple-900/50 text-purple-700 dark:text-purple-300 py-1.5 px-4 rounded-full border border-purple-200 dark:border-purple-500/50">
                        {abResult.relative_reduction}% Relative Drawdown
                    </span>
                </div>
             </motion.div>
          )}
        </div>

        {/* PORTFOLIO OPTIMIZATION */}
        <div className="glass-card p-8 border-t-4 border-t-blue-500 col-span-1 lg:col-span-2">
          <div className="flex justify-between items-center bg-black/5 dark:bg-white/5 p-4 rounded-2xl mb-6">
             <div className="flex items-center gap-3">
                <div className="p-3 bg-blue-500/20 text-blue-600 dark:text-blue-500 rounded-xl">
                   <Briefcase size={24} />
                </div>
                <div>
                   <h4 className="text-xl font-bold dark:text-white">Retention Portfolio Optimizer</h4>
                   <p className="text-xs text-slate-500 dark:text-gray-400">Intelligently allocate budget across playbook interventions.</p>
                </div>
             </div>
             <div className="flex items-center gap-4">
                 <div className="space-y-1">
                    <label className="text-[10px] uppercase tracking-widest text-slate-500 dark:text-gray-400 font-bold">Total Budget Limit ($)</label>
                    <input type="number" value={portfolioParams.budget} onChange={e => setPortfolioParams({...portfolioParams, budget: e.target.value})} className="w-32 bg-slate-100 dark:bg-black/40 border border-slate-200 dark:border-blue-900/40 p-2 rounded-lg dark:text-white focus:outline-none focus:border-blue-500 text-sm" />
                 </div>
                 <button 
                    onClick={() => runSimulation('portfolio', 'optimize-retention-portfolio', portfolioParams)}
                    className="flex items-center gap-2 bg-blue-600 hover:bg-blue-500 text-white px-6 py-3 rounded-full font-bold shadow-lg shadow-blue-500/20 transition-all text-sm uppercase tracking-wider whitespace-nowrap"
                 >
                    {loading === 'portfolio' ? <Activity className="animate-spin" size={16} /> : <Play size={16} />} Allocate Budget
                 </button>
             </div>
          </div>

          {portfolioResult && (
             <motion.div initial={{opacity: 0, y: 10}} animate={{opacity: 1, y: 0}} className="grid grid-cols-1 lg:grid-cols-4 gap-6">
                <div className="lg:col-span-1 space-y-4">
                   <div className="bg-blue-500/10 border border-blue-500/20 p-5 rounded-2xl h-full flex flex-col justify-center text-center">
                       <p className="text-[10px] uppercase tracking-widest text-blue-600 dark:text-blue-400 font-bold mb-2">Allocated Spend</p>
                       <p className="text-3xl font-black text-slate-900 dark:text-white mb-4">${portfolioResult.portfolio_summary?.estimated_cost?.toLocaleString()}</p>
                       
                       <p className="text-[10px] uppercase tracking-widest text-blue-600 dark:text-blue-400 font-bold mb-2">Projected Net Impact</p>
                       <p className="text-2xl font-black text-emerald-600 dark:text-emerald-400">+${portfolioResult.portfolio_summary?.estimated_net_impact?.toLocaleString()}</p>
                   </div>
                </div>
                <div className="lg:col-span-3 space-y-3">
                   {portfolioResult.strategy_metrics?.map((strategy, idx) => {
                       const isSelected = portfolioResult.selected_strategy_ids.includes(strategy.strategy_id);
                       return (
                           <div key={idx} className={`p-4 rounded-xl border flex items-center justify-between transition-all ${isSelected ? 'bg-black/5 dark:bg-blue-500/10 border-blue-500/50 shadow-[0_0_15px_rgba(59,130,246,0.1)]' : 'bg-transparent border-slate-200 dark:border-white/10 opacity-60 grayscale'}`}>
                               <div className="flex items-center gap-4">
                                   <div className={`w-3 h-3 rounded-full ${isSelected ? 'bg-blue-500 animate-pulse' : 'bg-slate-300 dark:bg-gray-600'}`}></div>
                                   <div>
                                       <p className="text-sm font-bold dark:text-white flex items-center gap-2">
                                          Strategy Tier {idx + 1} 
                                          <span className="text-[9px] px-2 py-0.5 rounded-md bg-black/10 dark:bg-white/10 uppercase">{strategy.priority} Priority</span>
                                       </p>
                                       <p className="text-xs text-slate-500 dark:text-gray-400 mt-1">{strategy.condition}</p>
                                   </div>
                               </div>
                               <div className="text-right">
                                   <p className="text-sm font-black dark:text-white">${strategy.estimated_cost?.toLocaleString()}</p>
                                   <p className="text-[10px] text-slate-500 uppercase">{strategy.targeted_customers} Coverage</p>
                               </div>
                           </div>
                       )
                   })}
                </div>
             </motion.div>
          )}
        </div>

      </div>
    </div>
  );
};

export default SimulationWorkbench;
