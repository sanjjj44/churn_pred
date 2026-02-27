import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { 
  Trophy, Gift, Zap, ShieldCheck, Gamepad2, ShoppingBag, 
  CreditCard, Play, CheckCircle2, ArrowRight
} from 'lucide-react';

const REWARD_TIERS = {
  Streaming: [
    { provider: 'Netflix', tier: 'Ultra HD Bundle', desc: '12 Months Free + 2 Profile Upgrades', color: 'bg-red-500/10 text-red-500 border-red-500/20' },
    { provider: 'Prime Video', tier: 'Prime Alliance', desc: '6 Months Free + Free E-commerce Shipping', color: 'bg-blue-500/10 text-blue-500 border-blue-500/20' },
    { provider: 'Disney+ Hotstar', tier: 'Premium Live', desc: 'VIP Access to Live Sports & Ad-Free Content', color: 'bg-indigo-500/10 text-indigo-500 border-indigo-500/20' },
    { provider: 'Spotify', tier: 'Audio Flow Premium', desc: '3 Months Free + HiFi Audio Lossless', color: 'bg-green-500/10 text-green-500 border-green-500/20' }
  ],
  'E-Commerce': [
    { provider: 'Amazon', tier: 'Prime Global', desc: '1 Year Free Shipping + Exclusive Sale Early Access', color: 'bg-orange-500/10 text-orange-500 border-orange-500/20' },
    { provider: 'Flipkart', tier: 'Plus SuperCoin Multiplier', desc: 'Double SuperCoins on all electronics & fashion', color: 'bg-yellow-500/10 text-yellow-500 border-yellow-500/20' },
    { provider: 'Myntra', tier: 'Insider Elite', desc: 'Flat 20% Off + Free Priority Shipping', color: 'bg-pink-500/10 text-pink-500 border-pink-500/20' }
  ],
  Banking: [
    { provider: 'Amazon Pay', tier: 'Cashback Max', desc: '5% Flat Cashback on all utility bill payments', color: 'bg-yellow-600/10 text-yellow-600 border-yellow-600/20' },
    { provider: 'Google Pay', tier: 'Scratch Card Guaranteed', desc: 'Guaranteed ₹500 on next 3 large transactions', color: 'bg-blue-600/10 text-blue-600 border-blue-600/20' },
    { provider: 'Indian Bank', tier: 'Zero MAB Status', desc: 'Zero Minimum Balance requirement for 2 years', color: 'bg-emerald-600/10 text-emerald-600 border-emerald-600/20' },
    { provider: 'Indian Overseas Bank', tier: 'Loan Rate Reduction', desc: '-0.5% Interest Rate on Car/Home Loans', color: 'bg-indigo-600/10 text-indigo-600 border-indigo-600/20' }
  ],
  Gaming: [
    { provider: 'Freefire', tier: 'Diamond Cache', desc: '1,000 Diamonds + Exclusive Elite Pass', color: 'bg-amber-500/10 text-amber-500 border-amber-500/20' },
    { provider: 'BGMI', tier: 'UC Drop Server', desc: '600 Unknown Cash (UC) + Mythic Outfit Set', color: 'bg-rose-500/10 text-rose-500 border-rose-500/20' },
    { provider: 'Call of Duty', tier: 'CP Arsenal', desc: '800 CoD Points + Legendary Weapon Blueprint', color: 'bg-slate-500/10 text-slate-500 border-slate-500/20' }
  ]
};

const ICONS = {
  Streaming: Play,
  'E-Commerce': ShoppingBag,
  Banking: CreditCard,
  Gaming: Gamepad2
};

const Rewards = ({ initialContext }) => {
  const [activeTab, setActiveTab] = useState('Streaming');

  useEffect(() => {
    if (initialContext && REWARD_TIERS[initialContext]) {
      setActiveTab(initialContext);
    } else if (initialContext === 'E-commerce') {
      setActiveTab('E-Commerce');
    }
  }, [initialContext]);

  const ActiveIcon = ICONS[activeTab];

  return (
    <div className="space-y-8 pb-32">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h2 className="text-4xl font-black text-slate-900 dark:text-foreground tracking-tight flex items-center gap-3">
             <div className="w-2 h-8 bg-yellow-400 rounded-full shadow-[0_0_10px_rgba(250,204,21,0.5)]"></div>
             Loyalty Rewards Terminal
          </h2>
          <p className="text-slate-600 dark:text-gray-500 mt-2 font-medium">Issue exclusive retention incentives tailored by industry vertical.</p>
        </div>
      </div>

      <div className="glass-panel p-2 flex gap-2 overflow-x-auto scrollbar-hide border-slate-200 dark:border-white/10 hidden-scrollbar">
        {Object.keys(REWARD_TIERS).map(tab => {
          const Icon = ICONS[tab];
          return (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`flex-1 py-4 px-6 rounded-2xl flex items-center justify-center gap-3 transition-all ${
                activeTab === tab 
                  ? 'bg-yellow-400 text-black font-black shadow-[0_0_15px_rgba(250,204,21,0.3)] ring-2 ring-yellow-400/50' 
                  : 'text-slate-500 dark:text-gray-500 font-bold hover:bg-black/5 dark:hover:bg-white/5 hover:text-slate-900 dark:hover:text-white border border-transparent'
              }`}
            >
              <Icon size={18} fill={activeTab === tab ? "currentColor" : "none"} />
              <span className="uppercase tracking-widest text-xs">{tab}</span>
            </button>
          )
        })}
      </div>

      <motion.div 
        key={activeTab}
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3 }}
        className="space-y-8"
      >
        <div className="glass-panel p-8 border-t-2 border-yellow-400 flex flex-col md:flex-row items-center gap-8 justify-between relative overflow-hidden group">
           <div className="absolute top-0 right-0 w-64 h-64 bg-yellow-400/5 rounded-full blur-3xl -mr-32 -mt-32 transition-transform group-hover:scale-110"></div>
           <div className="relative z-10 flex items-center gap-6">
              <div className="p-5 bg-yellow-400/20 text-yellow-600 dark:text-yellow-500 rounded-3xl shadow-[0_0_20px_rgba(250,204,21,0.2)]">
                 <ActiveIcon size={40} />
              </div>
              <div>
                 <h3 className="text-3xl font-black text-slate-900 dark:text-white uppercase tracking-tighter">{activeTab} Ecosystem</h3>
                 <p className="text-slate-600 dark:text-gray-400 font-bold mt-1">Select an optimal incentive to instantly broadcast to targeted assets.</p>
              </div>
           </div>
           <div className="relative z-10 p-4 border border-yellow-400/30 bg-yellow-400/5 rounded-2xl flex items-center gap-4 hidden md:flex">
              <div className="w-2 h-2 rounded-full bg-yellow-500 animate-pulse"></div>
              <span className="text-xs font-black uppercase tracking-widest text-yellow-600 dark:text-yellow-500">API Link Fully Operational</span>
           </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {REWARD_TIERS[activeTab].map((reward, i) => (
            <motion.div 
               initial={{ opacity: 0, scale: 0.9 }}
               animate={{ opacity: 1, scale: 1 }}
               transition={{ delay: i * 0.1 }}
               key={i} 
               className={`glass-card p-8 group relative overflow-hidden flex flex-col justify-between border-t-4 ${reward.color.replace('bg-', 'border-t-').split('/')[0]} hover:-translate-y-1 transition-all duration-300`}
            >
               <div className="mb-8">
                  <div className="flex justify-between items-start mb-6">
                     <span className={`text-[10px] font-black px-3 py-1 rounded-full tracking-tighter uppercase ${reward.color}`}>
                        {reward.provider}
                     </span>
                     <Gift className={reward.color.split(' ')[1]} size={24} />
                  </div>
                  <h4 className="text-2xl font-black text-slate-900 dark:text-foreground mb-4">{reward.tier}</h4>
                  <p className="text-sm font-bold text-slate-600 dark:text-gray-400 leading-relaxed flex gap-2">
                     <CheckCircle2 size={16} className="mt-0.5 flex-shrink-0 text-emerald-500" />
                     {reward.desc}
                  </p>
               </div>
               
               <button className="w-full py-4 rounded-xl flex items-center justify-center gap-2 font-black text-xs uppercase tracking-widest transition-all bg-slate-100 dark:bg-white/5 border border-slate-200 dark:border-white/10 text-slate-900 dark:text-white hover:bg-yellow-400 hover:text-black hover:border-yellow-400 shadow-lg hover:shadow-yellow-400/20">
                  <Zap size={16} /> Disburse Incentive
               </button>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </div>
  );
};

export default Rewards;
