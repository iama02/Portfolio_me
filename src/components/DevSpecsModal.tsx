import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Terminal, 
  Cpu, 
  Database, 
  Settings, 
  Wifi, 
  Activity, 
  X, 
  CheckCircle2, 
  AlertCircle, 
  CornerDownLeft,
  Flame,
  Binary
} from 'lucide-react';

interface DevSpecsModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSudoMode: (active: boolean) => void;
}

interface CommandOutput {
  id: string;
  type: 'input' | 'output' | 'error' | 'success' | 'system';
  text: string;
}

export default function DevSpecsModal({ isOpen, onClose, onSudoMode }: DevSpecsModalProps) {
  const [inputText, setInputText] = useState('');
  const [isSudo, setIsSudo] = useState(false);
  const [terminalHistory, setTerminalHistory] = useState<CommandOutput[]>([
    { id: '1', type: 'system', text: 'SYSTEM DIAGNOSTIC SHELL v2.026 - ONLINE' },
    { id: '2', type: 'system', text: 'Type "help" to view list of available diagnostics.' },
    { id: '3', type: 'system', text: '---------------------------------------------' }
  ]);
  
  // Real-time simulated stats
  const [cpuUsage, setCpuUsage] = useState(12);
  const [ramUsage, setRamUsage] = useState(256);
  const [ping, setPing] = useState(42);
  const [uptime, setUptime] = useState(0);

  const terminalEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  // Auto-scroll terminal
  useEffect(() => {
    if (terminalEndRef.current) {
      terminalEndRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  }, [terminalHistory]);

  // Simulated metrics updating
  useEffect(() => {
    if (!isOpen) return;

    const interval = setInterval(() => {
      setCpuUsage(prev => {
        const delta = Math.floor(Math.random() * 9) - 4; // -4 to +4
        return Math.max(8, Math.min(prev + delta, 45));
      });
      setRamUsage(prev => {
        const delta = Math.floor(Math.random() * 5) - 2;
        return Math.max(250, Math.min(prev + delta, 268));
      });
      setPing(prev => {
        const delta = Math.floor(Math.random() * 7) - 3;
        return Math.max(35, Math.min(prev + delta, 55));
      });
    }, 1200);

    return () => clearInterval(interval);
  }, [isOpen]);

  // Uptime counter and keyboard listeners
  useEffect(() => {
    if (!isOpen) return;
    
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    
    const interval = setInterval(() => {
      setUptime(prev => prev + 1);
    }, 1000);
    
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      clearInterval(interval);
    };
  }, [isOpen, onClose]);

  const handleCommandSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const cleanInput = inputText.trim().toLowerCase();
    if (!cleanInput) return;

    const newEntries: CommandOutput[] = [
      { id: Date.now().toString() + '-in', type: 'input', text: `iama02@cvr-chapter:~$ ${inputText}` }
    ];

    const addOutput = (text: string, type: CommandOutput['type'] = 'output') => {
      newEntries.push({ id: Math.random().toString(), type, text });
    };

    switch (cleanInput) {
      case 'help':
        addOutput('Available commands:');
        addOutput('  neofetch  - Display system and portfolio specs');
        addOutput('  skills    - List developer stacks & domains');
        addOutput('  projects  - Show active real-world systems');
        addOutput('  stats     - Print metrics & problem-solving logs');
        addOutput('  sudo      - Grant superuser developer override');
        addOutput('  clear     - Wipe current screen history');
        addOutput('  close     - Exit diagnostic terminal');
        break;

      case 'clear':
        setTerminalHistory([]);
        setInputText('');
        return;

      case 'close':
        onClose();
        setInputText('');
        return;

      case 'neofetch':
        addOutput('     .--.');
        addOutput('    |o_o |   Akshaya Thatikonda @ AI-Studio-Server');
        addOutput('    |:_/ |   ------------------------------------');
        addOutput('   //   \\ \\  OS: Linux Web Container Sandbox');
        addOutput('  (|     | ) Host: Google Cloud Run Cluster');
        addOutput(' /\'\\_   _/\'`\\ Kernel: React 18.3 x Vite 5.2');
        addOutput(' \\___)=(___/ Shell: iama02-portfolio-shell v1.0');
        addOutput('             Uptime: ' + Math.floor(uptime / 60) + 'm ' + (uptime % 60) + 's');
        addOutput('             Primary Target: Full-Stack & Intelligent AI Agents');
        break;

      case 'skills':
        addOutput('CORE DOMAIN MATRIX:');
        addOutput('  [01] FRONTEND: React, Next.js, TypeScript, Tailwind v4, Framer Motion');
        addOutput('  [02] BACKEND:  Node.js, Express, REST APIs, PostgreSQL, MongoDB, Firebase');
        addOutput('  [03] AI AGENT: Gemini AI SDK, Agent Workflows, Prompt Architecture');
        addOutput('  [04] CS CORE:  Algorithms, Data Structures, Java Programming, SQL');
        addOutput('  [05] COMMUN:   Computer Society of India (CSI) CVR Chapter Exec Member');
        break;

      case 'projects':
        addOutput('DEPLOYED PRODUCTION SYSTEMS:');
        addOutput('  - CampusMitra: Student Community Platform (Live Link Active)');
        addOutput('    | Stack: MongoDB, Express, React, Node, Gemini AI');
        addOutput('    | Live: https://campusmitra-85k5.onrender.com');
        break;

      case 'stats':
        addOutput('DEVELOPER TELEMETRY RECORD:');
        addOutput('  - LeetCode Solved: 200+ algorithms solved successfully');
        addOutput('  - GSSoC \'26 Status: Active Open-Source Contributor');
        addOutput('  - CSI Workshops: 5+ cross-functional technical events managed');
        addOutput('  - Community Impact: 150+ students mentored on Gemini AI demos');
        break;

      case 'sudo':
        if (isSudo) {
          addOutput('SUDO MODE IS ALREADY ACTIVE.', 'success');
        } else {
          setIsSudo(true);
          onSudoMode(true);
          addOutput('ACCESS GRANTED: DEVELOPER SENSE ACTIVE.', 'success');
          addOutput('>>> Initiating Cosmic Neon Accent Override across global DOM. Enjoy!', 'success');
        }
        break;

      default:
        addOutput(`Command not found: "${inputText}". Type "help" for a list of system capabilities.`, 'error');
    }

    setTerminalHistory(prev => [...prev, ...newEntries]);
    setInputText('');
  };

  // Click handler to refocus terminal input when clicking the console body
  const focusInput = () => {
    if (inputRef.current) {
      inputRef.current.focus();
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 md:p-10 select-none">
          {/* Backdrop Blur overlay */}
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-black/90 backdrop-blur-md cursor-crosshair"
          />

          {/* Main Specs HUD Container */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.95, y: 15 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 15 }}
            transition={{ type: 'spring', damping: 25, stiffness: 180 }}
            className="w-full max-w-5xl bg-[#080808]/95 border-2 border-[#D7E2EA]/15 rounded-[32px] overflow-hidden shadow-[0_0_50px_rgba(215,226,234,0.05)] relative z-10 flex flex-col h-[85vh] sm:h-[80vh] font-mono"
          >
            {/* Cosmic Matrix Gradient Overlay */}
            <div className="absolute inset-0 opacity-[0.03] pointer-events-none bg-[radial-gradient(#ffffff_1px,transparent_1px)] [background-size:16px_16px]" />

            {/* Neon Border Override if Sudo Mode */}
            {isSudo && (
              <div className="absolute inset-0 border-2 border-purple-500 rounded-[32px] pointer-events-none animate-pulse z-20" />
            )}

            {/* Modal Top Header Bar */}
            <div className="flex justify-between items-center bg-white/[0.03] border-b border-[#D7E2EA]/10 px-6 py-4 shrink-0">
              <div className="flex items-center gap-3">
                <div className="w-3 h-3 rounded-full bg-red-500/80 animate-pulse" />
                <div className="w-3 h-3 rounded-full bg-yellow-500/80" />
                <div className="w-3 h-3 rounded-full bg-green-500/80" />
                <span className="text-xs uppercase tracking-widest text-[#D7E2EA]/60 font-semibold ml-2">
                  [Diagnostic Console v2.026]
                </span>
                {isSudo && (
                  <span className="text-[10px] uppercase bg-purple-500/20 text-purple-400 border border-purple-500/30 px-2 py-0.5 rounded-md animate-bounce ml-2">
                    SUDO MODE
                  </span>
                )}
              </div>
              <button 
                onClick={onClose}
                className="p-1 rounded-lg bg-white/5 hover:bg-white/10 hover:text-white border border-white/10 text-[#D7E2EA]/60 transition-all duration-200"
                title="Close diagnostics (ESC)"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Grid Layout containing Metrics & Shell Terminal */}
            <div className="grid grid-cols-1 lg:grid-cols-[30%_70%] flex-1 overflow-hidden">
              
              {/* Left Panel: Simulated System Resource Telemetry */}
              <div className="border-b lg:border-b-0 lg:border-r border-[#D7E2EA]/10 p-6 flex flex-col gap-6 overflow-y-auto bg-black/40">
                <div>
                  <h4 className="text-xs uppercase tracking-[0.2em] text-[#D7E2EA]/40 mb-4 flex items-center gap-2">
                    <Activity className="w-3.5 h-3.5 text-blue-400" />
                    Resource Mon
                  </h4>
                  
                  {/* Cpu Telemetry Bar */}
                  <div className="space-y-2 mb-4">
                    <div className="flex justify-between text-xs text-[#D7E2EA]/80 font-medium">
                      <span>PROCESSOR CORE</span>
                      <span className="font-semibold text-blue-400">{cpuUsage}%</span>
                    </div>
                    <div className="w-full bg-white/5 h-1.5 rounded-full overflow-hidden">
                      <div 
                        className="bg-blue-400 h-full transition-all duration-1000 ease-out"
                        style={{ width: `${cpuUsage}%` }}
                      />
                    </div>
                  </div>

                  {/* Memory Usage Bar */}
                  <div className="space-y-2">
                    <div className="flex justify-between text-xs text-[#D7E2EA]/80 font-medium">
                      <span>VIRTUAL WORKSPACE</span>
                      <span className="font-semibold text-purple-400">{ramUsage}MB / 512MB</span>
                    </div>
                    <div className="w-full bg-white/5 h-1.5 rounded-full overflow-hidden">
                      <div 
                        className="bg-purple-400 h-full transition-all duration-1000 ease-out"
                        style={{ width: `${(ramUsage / 512) * 100}%` }}
                      />
                    </div>
                  </div>
                </div>

                <div className="border-t border-white/5 pt-6">
                  <h4 className="text-xs uppercase tracking-[0.2em] text-[#D7E2EA]/40 mb-4 flex items-center gap-2">
                    <Settings className="w-3.5 h-3.5 text-[#E040FB]" />
                    Engine Kernel
                  </h4>
                  <ul className="space-y-3.5 text-[11px] font-mono text-[#D7E2EA]/70">
                    <li className="flex justify-between">
                      <span className="text-[#D7E2EA]/40">FRAMEWORK</span>
                      <span>React v18.3</span>
                    </li>
                    <li className="flex justify-between">
                      <span className="text-[#D7E2EA]/40">BUNDLER</span>
                      <span>Vite + SWC</span>
                    </li>
                    <li className="flex justify-between">
                      <span className="text-[#D7E2EA]/40">STYLING</span>
                      <span>Tailwind CSS v4</span>
                    </li>
                    <li className="flex justify-between">
                      <span className="text-[#D7E2EA]/40">ANIMATOR</span>
                      <span>Framer Motion</span>
                    </li>
                  </ul>
                </div>

                <div className="border-t border-white/5 pt-6 mt-auto">
                  <h4 className="text-xs uppercase tracking-[0.2em] text-[#D7E2EA]/40 mb-4 flex items-center gap-2">
                    <Wifi className="w-3.5 h-3.5 text-green-400" />
                    Network Node
                  </h4>
                  <ul className="space-y-3.5 text-[11px] font-mono text-[#D7E2EA]/70">
                    <li className="flex justify-between items-center">
                      <span className="text-[#D7E2EA]/40">HOST CLUSTER</span>
                      <span className="flex items-center gap-1.5 text-green-400">
                        <CheckCircle2 className="w-3 h-3 shrink-0" />
                        ACTIVE
                      </span>
                    </li>
                    <li className="flex justify-between">
                      <span className="text-[#D7E2EA]/40">API LATENCY</span>
                      <span className="text-green-400 font-semibold">{ping}ms</span>
                    </li>
                    <li className="flex justify-between">
                      <span className="text-[#D7E2EA]/40">COMPILE STATUS</span>
                      <span className="text-blue-400 font-semibold">SUCCESS</span>
                    </li>
                  </ul>
                </div>
              </div>

              {/* Right Panel: Interactive CLI Shell Terminal */}
              <div 
                className="p-6 flex flex-col h-full overflow-hidden cursor-text bg-black/20"
                onClick={focusInput}
              >
                {/* Scrollable history log block */}
                <div className="flex-1 overflow-y-auto space-y-2.5 text-xs text-[#D7E2EA]/85 pr-2 custom-scrollbar">
                  {terminalHistory.map((line) => (
                    <div 
                      key={line.id} 
                      className={`leading-relaxed whitespace-pre-wrap ${
                        line.type === 'input' ? 'text-white font-medium' :
                        line.type === 'error' ? 'text-red-400/90' :
                        line.type === 'success' ? 'text-purple-400 font-semibold' :
                        line.type === 'system' ? 'text-[#D7E2EA]/40 font-semibold' :
                        'text-[#D7E2EA]/80 font-light'
                      }`}
                    >
                      {line.text}
                    </div>
                  ))}
                  <div ref={terminalEndRef} />
                </div>

                {/* Command Input Form Bar */}
                <form 
                  onSubmit={handleCommandSubmit}
                  className="mt-4 flex items-center gap-2.5 border-t border-white/10 pt-4 shrink-0"
                >
                  <span className="text-xs text-blue-400 font-semibold select-none">
                    iama02@cvr-chapter:~$
                  </span>
                  <input
                    ref={inputRef}
                    type="text"
                    value={inputText}
                    onChange={(e) => setInputText(e.target.value)}
                    className="flex-1 bg-transparent border-none outline-none text-xs text-white placeholder-white/20 select-text font-mono"
                    placeholder="Enter command... (e.g. neofetch, skills, sudo)"
                    autoComplete="off"
                    autoFocus
                  />
                  <button 
                    type="submit"
                    className="p-1.5 rounded-lg hover:bg-white/5 text-white/50 hover:text-white transition-all duration-100"
                    title="Send command"
                  >
                    <CornerDownLeft className="w-3.5 h-3.5" />
                  </button>
                </form>
              </div>

            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
