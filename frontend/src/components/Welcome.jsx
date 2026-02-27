import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Activity } from 'lucide-react';
import TechBackground from './TechBackground';

const Welcome = ({ onEnter }) => {
  return (
    <div className="min-h-screen bg-black text-white flex flex-col items-center justify-center p-6 relative overflow-hidden">
      <TechBackground />
      {/* Background Glows */}
      <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-red-600/10 blur-[120px] rounded-full"></div>
      <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-red-900/10 blur-[120px] rounded-full"></div>

      <motion.div 
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        className="z-10 text-center max-w-3xl space-y-10"
      >
        <div className="space-y-4">
          <motion.div 
            initial={{ scale: 0.8 }}
            animate={{ scale: 1 }}
            className="w-20 h-20 bg-gradient-to-br from-red-600 to-red-900 rounded-3xl mx-auto flex items-center justify-center shadow-red-600/20 mb-8"
          >
            <Activity size={40} className="text-white" />
          </motion.div>
          <h1 className="text-6xl font-black tracking-tighter mb-4">
            CUSTOMER CHURN PREDICTION INTELLIGENCE SYSTEM <span className="text-red-600">v4.0</span>
          </h1>
          <p className="text-gray-400 text-xl font-medium leading-relaxed">
            The next generation of AI-powered customer intelligence. <br />
            Deep-dive analysis for high-risk customer segments.
          </p>
        </div>

        <div className="flex flex-col items-center gap-6 pt-10">
          <motion.button 
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => onEnter('Streaming')}
            className="px-12 py-5 bg-white text-black rounded-full font-black text-lg hover:shadow-2xl transition-all flex items-center gap-3 group"
          >
            Launch Console
            <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
          </motion.button>
        </div>

        <div className="mt-16 grid grid-cols-3 gap-8 opacity-50">
          <div className="flex flex-col items-center">
            <div className="text-2xl font-bold">12k+</div>
            <div className="text-xs uppercase tracking-widest">Global Assets</div>
          </div>
          <div className="flex flex-col items-center">
            <div className="text-2xl font-bold">98.4%</div>
            <div className="text-xs uppercase tracking-widest">AI Accuracy</div>
          </div>
          <div className="flex flex-col items-center">
            <div className="text-2xl font-bold">40%</div>
            <div className="text-xs uppercase tracking-widest">Churn Reduction</div>
          </div>
        </div>
      </motion.div>
    </div>
  );
};

export default Welcome;
