import React from 'react';
import { motion } from 'framer-motion';

const TechBackground = () => {
  return (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden bg-slate-50 dark:bg-slate-950 bg-gradient-to-br from-slate-100 dark:from-slate-950 via-indigo-100/50 dark:via-indigo-950/20 to-emerald-100/60 dark:to-emerald-950/40">
      <div className="absolute inset-0 opacity-40">
        
        {/* Giant Green Ambient Core */}
        <motion.div
           animate={{
            scale: [1, 1.2, 1],
            x: [0, 100, 0],
            y: [0, -50, 0],
            opacity: [0.3, 0.5, 0.3],
          }}
          transition={{ duration: 25, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-1/4 left-1/4 w-[50rem] h-[30rem] bg-emerald-900 rounded-[100%] mix-blend-multiply dark:mix-blend-screen filter blur-[120px] -rotate-12"
        />

        {/* Dynamic Green Streaks */}
        <motion.div
          animate={{
            x: ['-20vw', '120vw'],
            y: ['10vh', '-20vh'],
            opacity: [0, 0.6, 0],
          }}
          transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
          className="absolute w-[40rem] h-32 bg-green-600 rounded-full mix-blend-multiply dark:mix-blend-screen filter blur-[80px] rotate-45"
        />

         <motion.div
          animate={{
            x: ['120vw', '-20vw'],
            y: ['80vh', '100vh'],
            opacity: [0, 0.5, 0],
          }}
          transition={{ duration: 22, repeat: Infinity, ease: "linear", delay: 5 }}
          className="absolute w-[60rem] h-40 bg-green-800 rounded-full mix-blend-multiply dark:mix-blend-screen filter blur-[100px] -rotate-12"
        />

        {/* Floating Dark Geometry */}
        <motion.div
          animate={{
            y: [0, -150, 0],
            rotate: [0, 90, 180],
            opacity: [0.4, 0.7, 0.4]
          }}
          transition={{ duration: 30, repeat: Infinity, ease: "easeInOut" }}
          className="absolute bottom-10 right-1/4 w-96 h-96 border-[40px] border-emerald-900/10 dark:border-zinc-900 rounded-3xl mix-blend-multiply dark:mix-blend-overlay filter blur-[10px]"
        />

         <motion.div
          animate={{
            x: [0, 200, 0],
            rotate: [0, -180, -360],
            opacity: [0.3, 0.6, 0.3]
          }}
          transition={{ duration: 40, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-20 left-10 w-[30rem] h-[30rem] border-[20px] border-emerald-900/10 dark:border-emerald-900/30 rounded-full mix-blend-multiply dark:mix-blend-overlay filter blur-[20px]"
        />

      </div>
      <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20 brightness-100 contrast-150 mix-blend-overlay"></div>
    </div>
  );
};

export default TechBackground;
