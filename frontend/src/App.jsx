import { LayoutDashboard, Users, Settings as SettingsIcon, Bell, Search, Menu, Sun, Moon, Database, Upload, HelpCircle, LogOut, Info, Activity, Trophy } from 'lucide-react';
import Welcome from './components/Welcome';
import ChurnRisk from './pages/ChurnRisk';
import SearchDashboard from './pages/SearchDashboard';
import Notifications from './pages/Notifications';
import Settings from './pages/Settings';
import About from './pages/About';
import Rewards from './pages/Rewards';
import { useTheme } from './context/ThemeContext';
import MultiPlatformAnalysis from './pages/MultiPlatformAnalysis';
import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

import TechBackground from './components/TechBackground';

// Main App Component remains

const Sidebar = ({ currentView, setView }) => {
  const { theme } = useTheme();
  return (
    <motion.div 
      initial={{ x: -250 }}
      animate={{ x: 0 }}
      className="w-64 h-screen max-w-xs glass-panel rounded-r-3xl rounded-l-none border-l-0 fixed left-0 top-0 z-20 flex flex-col p-6 hidden md:flex"
    >
      <div className="flex items-center gap-3 mb-10">
        <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-emerald-600 to-emerald-900 flex items-center justify-center font-bold text-white shadow-[0_0_10px_rgba(16,185,129,0.3)] dark:shadow-[0_0_10px_rgba(16,185,129,0.5)]">
          S
        </div>
        <h1 className="text-xl font-bold text-emerald-700 dark:text-emerald-500 tracking-wider">C.C.P.I.S.</h1>
      </div>

      <nav className="flex-1 space-y-2">
        <p className="text-[10px] uppercase font-bold text-gray-500 mb-4 ml-4">Analyze</p>
        <NavItem icon={<Users size={20} />} label="Churn Risk Engine" active={currentView === 'risk'} onClick={() => setView('risk')} badge="Core" color="green" />
        <NavItem icon={<Activity size={20} />} label="Multi-Platform Analysis" active={currentView === 'multiplatform'} onClick={() => setView('multiplatform')} color="emerald" />
        <NavItem icon={<Trophy size={20} />} label="Loyalty Rewards" active={currentView === 'rewards'} onClick={() => setView('rewards')} badge="New" color="yellow" />
        
        <p className="text-[10px] uppercase font-bold text-gray-500 mt-8 mb-4 ml-4">System</p>
        <NavItem icon={<Bell size={20} />} label="Notifications" active={currentView === 'notifications'} onClick={() => setView('notifications')} color="white" />
        <NavItem icon={<Info size={20} />} label="About Platform" active={currentView === 'about'} onClick={() => setView('about')} color="white" />
        <NavItem icon={<SettingsIcon size={20} />} label="Settings" active={currentView === 'settings'} onClick={() => setView('settings')} color="white" />
      </nav>
    </motion.div>
  );
};

const NavItem = ({ icon, label, active, badge, onClick, color }) => {
  const getColors = () => {
    if (color === 'emerald') return active ? 'bg-gradient-to-r from-emerald-600/10 to-transparent border-l-2 border-emerald-500 text-emerald-800 dark:text-white bg-black/5 dark:bg-white/5' : 'text-slate-600 dark:text-gray-500 hover:text-emerald-600 dark:hover:text-emerald-400 hover:bg-black/5 dark:hover:bg-white/5';
    if (color === 'green') return active ? 'bg-gradient-to-r from-green-500/10 to-transparent border-l-2 border-green-500 text-green-800 dark:text-white bg-black/5 dark:bg-white/5' : 'text-slate-600 dark:text-gray-500 hover:text-green-600 dark:hover:text-green-500 hover:bg-black/5 dark:hover:bg-white/5';
    if (color === 'yellow') return active ? 'bg-gradient-to-r from-yellow-500/10 to-transparent border-l-2 border-yellow-500 text-yellow-800 dark:text-white bg-black/5 dark:bg-white/5' : 'text-slate-600 dark:text-gray-500 hover:text-yellow-600 dark:hover:text-yellow-500 hover:bg-black/5 dark:hover:bg-white/5';
    return active ? 'bg-gradient-to-r from-slate-400/20 dark:from-white/10 to-transparent border-l-2 border-slate-600 dark:border-white text-slate-900 dark:text-white bg-black/5 dark:bg-white/5' : 'text-slate-600 dark:text-gray-500 hover:text-slate-900 dark:hover:text-foreground hover:bg-black/5 dark:hover:bg-white/5';
  };

  const getIconColorClass = () => {
    if (!active) return '';
    if (color === 'emerald') return 'text-emerald-600 dark:text-emerald-500';
    if (color === 'green') return 'text-green-600 dark:text-green-500';
    if (color === 'yellow') return 'text-yellow-600 dark:text-yellow-500';
    return 'text-slate-800 dark:text-white';
  };

  return (
    <button 
      onClick={onClick}
      className={`w-full flex items-center justify-between gap-3 px-4 py-3 rounded-xl transition-all duration-300 ${getColors()}`}
    >
      <div className="flex items-center gap-3">
        <span className={getIconColorClass()}>{icon}</span>
        <span className="font-medium">{label}</span>
      </div>
      {badge && <span className="text-[10px] uppercase font-bold bg-black/10 dark:bg-white/10 text-slate-800 dark:text-white px-2 py-1 rounded-full">{badge}</span>}
    </button>
  );
};

const Header = () => {
  const { theme, toggleTheme } = useTheme();
  return (
    <header className="h-20 flex items-center justify-between px-8 z-10 relative">
      <div className="flex items-center gap-4">
        <button className="md:hidden text-slate-500 dark:text-gray-400 hover:text-slate-900 dark:hover:text-white">
          <Menu size={24} />
        </button>
        <div className="relative hidden sm:block">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500 dark:text-gray-500" size={18} />
          <input 
            type="text" 
            placeholder="Search risk profiles, models, logs..." 
            className="bg-black/5 dark:bg-white/5 border border-black/10 dark:border-white/10 rounded-full pl-10 pr-4 py-2 text-sm text-slate-900 dark:text-white focus:outline-none focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 transition-all placeholder-slate-500 dark:placeholder-gray-500 w-80 glass-card"
          />
        </div>
      </div>

      <div className="flex items-center gap-4">
        <button 
          onClick={toggleTheme}
          className="p-2 rounded-xl bg-black/5 dark:bg-white/5 border border-black/10 dark:border-white/10 text-slate-500 dark:text-gray-400 hover:text-emerald-600 dark:hover:text-emerald-500 transition-all"
        >
          {theme === 'dark' ? <Sun size={20} /> : <Moon size={20} />}
        </button>
        
        <button className="relative text-slate-500 dark:text-gray-400 hover:text-slate-900 dark:hover:text-foreground transition-colors p-2">
          <Bell size={20} />
          <span className="absolute top-2 right-2 w-2 h-2 bg-emerald-500 rounded-full animate-ping"></span>
          <span className="absolute top-2 right-2 w-2 h-2 bg-emerald-500 rounded-full"></span>
        </button>
      </div>
    </header>
  );
};

function App() {
  const [showWelcome, setShowWelcome] = useState(true);
  const [currentView, setView] = useState('risk');
  const [domain, setDomain] = useState('Streaming');
  const [rewardContext, setRewardContext] = useState('Streaming');

  const handleEnter = (selectedDomain) => {
    setDomain(selectedDomain);
    setShowWelcome(false);
  };

  if (showWelcome) {
    return <Welcome onEnter={handleEnter} />;
  }

  return (
    <div className="min-h-screen bg-background text-foreground relative flex transition-colors duration-500">
      <TechBackground />
      <Sidebar currentView={currentView} setView={setView} />
      <div className="flex-1 md:ml-64 relative z-10 flex flex-col min-h-screen">
        <Header />
        <main className="flex-1 overflow-x-hidden overflow-y-auto bg-transparent p-4 md:p-8">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentView}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.3 }}
            >
              {currentView === 'risk' && <ChurnRisk setView={setView} setRewardContext={setRewardContext} />}
              {currentView === 'multiplatform' && <MultiPlatformAnalysis setView={setView} setRewardContext={setRewardContext} />}
              {currentView === 'rewards' && <Rewards initialContext={rewardContext} />}
              {currentView === 'notifications' && <Notifications />}
              {currentView === 'about' && <About />}
              {currentView === 'settings' && <Settings />}

            </motion.div>
          </AnimatePresence>
        </main>
      </div>
    </div>
  );
}

export default App;

