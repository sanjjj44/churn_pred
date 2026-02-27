import React from 'react';
import { useTheme } from '../context/ThemeContext';
import { Sun, Moon, Monitor, Shield, User, Smartphone, Globe, Lock } from 'lucide-react';

const Settings = () => {
  const { theme, toggleTheme } = useTheme();

  const Section = ({ icon: Icon, title, description, children }) => (
    <div className="glass-panel p-8 space-y-6">
      <div className="flex gap-4">
        <div className="p-3 rounded-2xl bg-neonPurple/10 text-neonPurple h-fit">
          <Icon size={24} />
        </div>
        <div>
          <h3 className="text-xl font-bold text-slate-900 dark:text-white">{title}</h3>
          <p className="text-slate-600 dark:text-gray-500 text-sm">{description}</p>
        </div>
      </div>
      <div className="pt-4 border-t border-black/5 dark:border-white/5">
        {children}
      </div>
    </div>
  );

  return (
    <div className="max-w-4xl mx-auto space-y-8 pb-10">
      <div>
        <h2 className="text-3xl font-bold text-slate-900 dark:text-white">System Settings</h2>
        <p className="text-slate-600 dark:text-gray-500 mt-1">Configure your analytics workspace and account preferences.</p>
      </div>

      <Section 
        icon={Monitor} 
        title="Appearance" 
        description="Customize how CUSTOMER CHURN PREDICTION INTELLIGENCE SYSTEM looks on your device."
      >
        <div className="flex flex-wrap gap-4">
          <button 
            onClick={() => theme !== 'light' && toggleTheme()}
            className={`flex-1 min-w-[150px] p-6 rounded-3xl border-2 transition-all flex flex-col items-center gap-3 ${
              theme === 'light' ? 'border-neonPurple bg-neonPurple/10 text-neonPurple' : 'border-slate-200 dark:border-panel-border bg-slate-50 dark:bg-panel hover:bg-slate-100 dark:hover:bg-white/5 text-slate-500 dark:text-white'
            }`}
          >
            <Sun size={32} />
            <span className="font-bold">Light Theme</span>
          </button>
          <button 
            onClick={() => theme !== 'dark' && toggleTheme()}
            className={`flex-1 min-w-[150px] p-6 rounded-3xl border-2 transition-all flex flex-col items-center gap-3 ${
              theme === 'dark' ? 'border-neonPurple bg-neonPurple/5 text-neonPurple' : 'border-slate-200 dark:border-panel-border bg-slate-50 dark:bg-panel hover:bg-slate-100 dark:hover:bg-white/5 text-slate-500 dark:text-white'
            }`}
          >
            <Moon size={32} />
            <span className="font-bold">Dark Theme</span>
          </button>
        </div>
      </Section>

      <Section 
        icon={User} 
        title="Profile & Experience" 
        description="Preferences for data visualization and AI insights."
      >
        <div className="space-y-4">
          {[
            { label: 'Auto-refresh live data', enabled: true },
            { label: 'Explainable AI detailed mode', enabled: true },
            { label: 'Compact dashboard grid', enabled: false },
            { label: 'Enable floating particles', enabled: true }
          ].map((pref, i) => (
            <div key={i} className="flex justify-between items-center p-4 rounded-2xl bg-black/5 dark:bg-white/5">
              <span className="font-medium text-slate-900 dark:text-white">{pref.label}</span>
              <div className={`w-12 h-6 rounded-full p-1 transition-colors cursor-pointer ${pref.enabled ? 'bg-neonCyan' : 'bg-slate-300 dark:bg-gray-700'}`}>
                <div className={`w-4 h-4 bg-white rounded-full transition-transform ${pref.enabled ? 'translate-x-6' : ''}`}></div>
              </div>
            </div>
          ))}
        </div>
      </Section>

      <Section 
        icon={Shield} 
        title="Security & Access" 
        description="Manage your API keys and data privacy settings."
      >
        <div className="flex items-center justify-between p-4 rounded-2xl bg-rose-500/10 border border-rose-500/20 text-rose-500">
          <div className="flex items-center gap-3">
            <Lock size={20} />
            <span className="font-bold text-sm">Strict Data Privacy Enabled</span>
          </div>
          <button className="text-xs font-bold uppercase underline">Configure</button>
        </div>
      </Section>
    </div>
  );
};

export default Settings;
