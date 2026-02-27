import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Bell, CheckCircle2, Info, Star, MessageSquare, ShieldCheck } from 'lucide-react';

const Notifications = () => {
  const [notifications, setNotifications] = useState([
    {
      id: 1,
      type: 'welcome',
      title: 'Welcome to CUSTOMER CHURN PREDICTION INTELLIGENCE SYSTEM!',
      message: 'Explore your real-time analytics and predictive churn dashboards. We have auto-generated some synthetic data for you to start.',
      time: 'Just now',
      read: false,
      icon: <Star className="text-amber-400" />
    },
    {
      id: 2,
      type: 'info',
      title: 'AI Engine v2.0 Active',
      message: 'We have upgraded your churn prediction models. Accuracy has improved by 14% on complex watch histories.',
      time: '1h ago',
      read: true,
      icon: <ShieldCheck className="text-neonCyan" />
    }
  ]);

  return (
    <div className="max-w-4xl mx-auto space-y-8 pb-10">
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-3xl font-bold text-slate-900 dark:text-white">Inbox & Activity</h2>
          <p className="text-slate-600 dark:text-gray-500 mt-1">Stay updated with system alerts and platform recommendations.</p>
        </div>
        <button className="text-sm font-medium text-neonPurple hover:underline">Mark all as read</button>
      </div>

      <div className="space-y-4">
        {notifications.map((notif) => (
          <motion.div 
            key={notif.id}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className={`p-6 rounded-3xl border transition-all ${
              notif.read ? 'bg-slate-100 dark:bg-panel/50 border-slate-200 dark:border-panel-border' : 'bg-slate-50 dark:bg-panel border-neonPurple/30 shadow-sm'
            }`}
          >
            <div className="flex gap-6">
              <div className="mt-1">{notif.icon}</div>
              <div className="flex-1">
                <div className="flex justify-between items-start mb-2">
                  <h4 className="font-bold text-lg text-slate-900 dark:text-white">{notif.title}</h4>
                  <span className="text-xs text-slate-500 dark:text-gray-500 font-medium tracking-wider uppercase">{notif.time}</span>
                </div>
                <p className="text-slate-600 dark:text-gray-500 leading-relaxed text-sm md:text-base">{notif.message}</p>
                {!notif.read && (
                  <button className="mt-4 text-xs font-bold uppercase tracking-widest text-neonPurple bg-neonPurple/10 px-4 py-2 rounded-lg">
                    Acknowledge
                  </button>
                )}
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      <div className="glass-panel p-10 flex flex-col items-center text-center gap-6">
        <div className="p-4 rounded-full bg-black/5 dark:bg-white/5 text-slate-500 dark:text-gray-400">
          <MessageSquare size={32} />
        </div>
        <div>
          <h3 className="text-2xl font-bold text-slate-900 dark:text-white mb-2">Platform Feedback</h3>
          <p className="text-slate-600 dark:text-gray-500 max-w-sm mb-6">Help us improve the predictive intelligence. Have a feature request or found a bug?</p>

          <form className="w-full max-w-md space-y-4 text-left" onSubmit={(e) => { e.preventDefault(); alert("Feedback Submitted!"); }}>
            <div>
              <label className="block text-xs font-bold text-slate-500 dark:text-gray-400 uppercase tracking-widest mb-2">Name</label>
              <input 
                type="text" 
                required
                className="w-full bg-black/5 dark:bg-white/5 border border-black/10 dark:border-white/10 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-red-600 focus:ring-1 focus:ring-red-600 transition-all text-slate-900 dark:text-white placeholder-slate-400 dark:placeholder-gray-600"
                placeholder="John Doe"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-500 dark:text-gray-400 uppercase tracking-widest mb-2">Email</label>
              <input 
                type="email" 
                required
                className="w-full bg-black/5 dark:bg-white/5 border border-black/10 dark:border-white/10 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-red-600 focus:ring-1 focus:ring-red-600 transition-all text-slate-900 dark:text-white placeholder-slate-400 dark:placeholder-gray-600"
                placeholder="john@example.com"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-500 dark:text-gray-400 uppercase tracking-widest mb-2">About the Application</label>
              <textarea 
                required
                rows="4"
                className="w-full bg-black/5 dark:bg-white/5 border border-black/10 dark:border-white/10 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-red-600 focus:ring-1 focus:ring-red-600 transition-all text-slate-900 dark:text-white placeholder-slate-400 dark:placeholder-gray-600 resize-none"
                placeholder="Share your thoughts or report an issue..."
              ></textarea>
            </div>
            <button type="submit" className="neon-button w-full mt-2">Submit Feedback</button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Notifications;
