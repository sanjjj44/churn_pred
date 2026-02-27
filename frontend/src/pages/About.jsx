import React from 'react';
import { motion } from 'framer-motion';
import { Info, ShieldCheck, Database, Zap, Mail } from 'lucide-react';

const About = () => {
  return (
    <div className="max-w-4xl mx-auto space-y-12 pb-20">
      <div className="text-center space-y-4">
        <h2 className="text-4xl font-black text-emerald-600 dark:text-emerald-500">About CUSTOMER CHURN PREDICTION INTELLIGENCE SYSTEM</h2>
        <p className="text-slate-600 dark:text-gray-500 text-lg max-w-2xl mx-auto">
          The next generation of predictive customer intelligence.
        </p>
      </div>

      <div className="glass-panel p-10 relative overflow-hidden text-center md:text-left">
        <div className="absolute top-0 right-0 p-8 opacity-10">
          <Info size={120} />
        </div>
        <p className="text-xl leading-relaxed text-slate-700 dark:text-gray-300 relative z-10">
          This application is an AI-powered Customer Churn Prediction and Analytics platform designed to identify customers likely to leave within the next 30 days. It analyzes product usage logs, support interactions, and demographic data to generate predictions and actionable insights. The system supports multiple domains such as e-commerce, banking, and streaming platforms, helping businesses improve retention strategies through data-driven decisions. It also enables real-time analysis of uploaded datasets and provides performance metrics for evaluation.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <FeatureCard 
          icon={<ShieldCheck className="text-emerald-600" />}
          title="Multi-Algorithm"
          desc="Simultaneous analysis across XGBoost, Neural Networks, and Random Forest."
        />
        <FeatureCard 
          icon={<Database className="text-emerald-500" />}
          title="Data Sanitization"
          desc="Autonomous duplicate removal and Min-Max normalization pipeline."
        />
        <FeatureCard 
          icon={<Zap className="text-emerald-400" />}
          title="Precision Targeting"
          desc="Strategic focus on the top 10% highest risk segments with >40% capture."
        />
      </div>

      <div className="glass-panel p-10">
        <h3 className="text-2xl font-black text-slate-900 dark:text-foreground mb-8 text-center flex items-center justify-center gap-3">
          <div className="w-8 h-1 bg-emerald-600 rounded-full"></div>
          MEET THE ARCHITECTURE TEAM
          <div className="w-8 h-1 bg-emerald-600 rounded-full"></div>
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <TeamMember name="K.GUNAALAN" email="gunaalan44@gmail.com" />
          <TeamMember name="AARON FRANCIS" email="francisaaron721@gmail.com" />
          <TeamMember name="BHUVANESHWAR.A" email="bhuvankio15@gmail.com" />
          <TeamMember name="SANJAI.S" email="sanjaishankar2005@gmail.com" />
          <TeamMember name="SHARANKUMAR.S" email="sharankumar.sekare@gmail.com" />
          <TeamMember name="SANJIT.R" email="jitsan06@gmail.com" />
        </div>
      </div>
    </div>
  );
};

const FeatureCard = ({ icon, title, desc }) => (
  <div className="glass-card p-6 space-y-4 border-l-4 border-l-transparent hover:border-l-emerald-500 transition-all">
    <div className="p-3 rounded-2xl bg-black/5 dark:bg-white/5 w-fit">
      {icon}
    </div>
    <h3 className="text-xl font-bold text-slate-900 dark:text-white">{title}</h3>
    <p className="text-sm text-slate-600 dark:text-gray-500 leading-relaxed">{desc}</p>
  </div>
);

const TeamMember = ({ name, email }) => (
  <div className="glass-card p-4 flex flex-col justify-center border-black/5 dark:border-white/5 hover:border-emerald-500/30">
    <h4 className="font-black text-slate-800 dark:text-gray-200 tracking-wider text-sm">{name}</h4>
    <div className="flex items-center gap-2 mt-2 text-slate-500 dark:text-gray-400 group cursor-pointer transition-colors hover:text-emerald-600 dark:hover:text-emerald-400">
      <Mail size={14} className="flex-shrink-0" />
      <span className="text-xs font-mono">{email}</span>
    </div>
  </div>
);

export default About;
