import React, { useState } from 'react';
import { 
  Github, 
  MapPin, 
  GraduationCap, 
  Search, 
  BookOpen, 
  Users, 
  Compass, 
  Share2, 
  Settings, 
  Bell, 
  Plus, 
  Eye, 
  TrendingUp, 
  ExternalLink,
  MessageCircle,
  HelpCircle,
  CheckCircle,
  Clock,
  Sparkles,
  ShoppingBag,
  Briefcase,
  Layers,
  Code
} from 'lucide-react';

// ==========================================
// 1. SAKHIMARKET SUNSET LANDING PAGE MOCKUP
// ==========================================
export const SakhiMarketMockup: React.FC = () => {
  return (
    <div className="w-full h-full min-h-[350px] relative flex flex-col justify-between bg-gradient-to-b from-[#2E0F1F] via-[#4A1D34] to-[#0A0612] text-white p-4 sm:p-6 overflow-hidden rounded-[20px] sm:rounded-[30px] border border-pink-500/10">
      {/* Sun glow effect */}
      <div className="absolute top-[20%] left-1/2 -translate-x-1/2 w-48 h-48 bg-orange-500/35 rounded-full blur-[60px]" />
      
      {/* Header */}
      <div className="flex justify-between items-center z-10 border-b border-white/5 pb-2">
        <div className="flex items-center gap-2">
          <div className="w-6 h-6 bg-rose-600 rounded-lg flex items-center justify-center font-bold text-xs shadow-md shadow-rose-600/30">
            S
          </div>
          <span className="font-bold text-xs tracking-wide">SakhiMarket</span>
        </div>
        <div className="hidden sm:flex items-center gap-3 text-[10px] text-white/70">
          <span className="text-white font-medium">Home</span>
          <span>Marketplace</span>
          <span>Hire a Sakhi</span>
          <span>AI Tools</span>
        </div>
        <button className="bg-rose-700 hover:bg-rose-600 text-white text-[9px] sm:text-[10px] font-semibold px-2.5 py-1 rounded-full transition-all duration-300 shadow-md shadow-rose-900/40">
          Become a Seller
        </button>
      </div>

      {/* Main Hero statement */}
      <div className="my-[auto] text-center z-10 max-w-lg mx-auto relative px-2">
        {/* Floating polaroid 1 (Left side) */}
        <div className="absolute -left-12 top-0 w-20 sm:w-26 bg-white/95 text-neutral-900 p-1 sm:p-1.5 rounded-sm shadow-xl rotate-[-8deg] hidden lg:block border border-gray-100">
          <div className="w-full aspect-square bg-[#FFE4E6] rounded-sm flex items-center justify-center text-rose-500 text-lg">
            🌸
          </div>
          <p className="text-[7px] font-bold mt-1 text-center font-sans tracking-tight leading-none text-rose-950">Artisan Crafts</p>
        </div>

        {/* Floating polaroid 2 (Right side) */}
        <div className="absolute -right-12 top-6 w-20 sm:w-26 bg-white/95 text-neutral-900 p-1 sm:p-1.5 rounded-sm shadow-xl rotate-[10deg] hidden lg:block border border-gray-100">
          <div className="w-full aspect-square bg-[#FEF3C7] rounded-sm flex items-center justify-center text-amber-500 text-lg">
            ✨
          </div>
          <p className="text-[7px] font-bold mt-1 text-center font-sans tracking-tight leading-none text-amber-950">Handicrafts</p>
        </div>

        <span className="inline-block bg-white/10 backdrop-blur-md text-[8px] sm:text-[9px] text-[#FFE4E6] px-2 py-0.5 rounded-full border border-white/10 uppercase tracking-widest font-semibold mb-3">
          ✨ Empowering Women
        </span>
        <h1 className="text-base sm:text-2xl font-bold tracking-tight text-white leading-tight font-sans">
          Platform that turns your <br className="hidden sm:inline" />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-300 via-rose-300 to-pink-300 font-extrabold">skills & passion</span> into income.
        </h1>
        <p className="text-[9px] sm:text-[11px] text-white/70 mt-2 font-light max-w-sm mx-auto">
          An AI-powered digital marketplace for independent women to sell handmade products and offer local services easily.
        </p>
        
        <button className="mt-4 bg-white hover:bg-neutral-100 text-neutral-950 text-[10px] sm:text-xs px-4 py-1.5 rounded-full font-semibold transition-all duration-300 shadow-lg shadow-white/10 flex items-center gap-1.5 mx-auto">
          Explore Projects <span className="text-[10px]">→</span>
        </button>
      </div>

      {/* Stats footer (Cinematic strip) */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-2 text-center border-t border-white/5 pt-3 mt-2 z-10 bg-black/20 backdrop-blur-md rounded-xl p-2.5">
        <div>
          <div className="text-[10px] sm:text-xs font-black text-rose-300">10,000+</div>
          <div className="text-[7px] sm:text-[8px] uppercase text-white/50 tracking-wider">Entrepreneurs</div>
        </div>
        <div>
          <div className="text-[10px] sm:text-xs font-black text-amber-300">50,000+</div>
          <div className="text-[7px] sm:text-[8px] uppercase text-white/50 tracking-wider font-sans">Custom Products</div>
        </div>
        <div>
          <div className="text-[10px] sm:text-xs font-black text-pink-300">AI-Powered</div>
          <div className="text-[7px] sm:text-[8px] uppercase text-white/50 tracking-wider">Dynamic Pricing</div>
        </div>
        <div>
          <div className="text-[10px] sm:text-xs font-black text-[#FFE4E6]">₹50M+</div>
          <div className="text-[7px] sm:text-[8px] uppercase text-white/50 tracking-wider">Local Earnings</div>
        </div>
      </div>
    </div>
  );
};


// ==========================================
// 2. GITHUB PROFILE DEVELOPER IDENTITY
// ==========================================
export const GithubProfileMockup: React.FC = () => {
  return (
    <div className="w-full h-full min-h-[350px] bg-[#0d1117] text-[#c9d1d9] p-4 sm:p-5 flex flex-col justify-between overflow-hidden rounded-[20px] sm:rounded-[30px] border border-[#30363d] font-sans antialiased">
      {/* Top GitHub Navbar search and profile */}
      <div className="flex items-center justify-between border-b border-[#21262d] pb-3 text-xs mb-3 text-[#f0f6fc]">
        <div className="flex items-center gap-2.5">
          <Github className="w-5 h-5 text-white" />
          <span className="font-semibold text-xs text-white/90">iam02</span>
          <span className="hidden sm:inline px-1.5 py-0.5 rounded-md bg-[#161b22] border border-[#30363d] text-[10px] text-white/50">
            Type / to search
          </span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse" />
          <span className="text-[9px] uppercase tracking-wider text-emerald-400 font-bold font-mono">Active Developer</span>
        </div>
      </div>

      {/* Profile Sidebar & Readme Layout */}
      <div className="flex-1 grid grid-cols-1 md:grid-cols-[28%_72%] gap-4 min-h-0 overflow-y-auto pr-1">
        
        {/* Left Column (Avatar & Details) */}
        <div className="flex flex-row md:flex-col items-center md:items-start gap-3 md:gap-4 md:border-r md:border-[#21262d] md:pr-4">
          <div className="w-14 h-14 sm:w-20 sm:h-20 rounded-full border-2 border-[#30363d] overflow-hidden bg-[#161b22] relative shrink-0">
            <img 
              src="/input_file_0.jpeg" 
              alt="Akshaya Profile" 
              className="w-full h-full object-cover" 
              onError={(e) => {
                // Return fallback user avatar if image not ready
                (e.target as HTMLImageElement).src = 'https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260412_055344_5eff02e0-87a5-41ce-b64f-eb08da8f33db.png&w=1280&q=85';
              }}
            />
          </div>
          <div className="space-y-1.5 text-left leading-normal">
            <h2 className="text-sm sm:text-base font-bold text-[#f0f6fc] leading-none">Akshaya Thatikonda</h2>
            <p className="text-[11px] text-[#8b949e] font-mono leading-none">iam02</p>
            <div className="flex items-center gap-1 text-[10px] text-[#8b949e] pt-1">
              <MapPin className="w-2.5 h-2.5 text-[#8b949e]" />
              <span>Hyderabad, India</span>
            </div>
            <div className="flex flex-wrap gap-1 pt-1.5">
              <span className="text-[8px] font-mono px-1.5 py-0.5 rounded-full bg-blue-950/40 text-blue-300 border border-blue-900/30">MERN Stack</span>
              <span className="text-[8px] font-mono px-1.5 py-0.5 rounded-full bg-purple-950/40 text-purple-300 border border-purple-900/30">Data Science</span>
            </div>
          </div>
        </div>

        {/* Right Column (Readme Markdown representation) */}
        <div className="flex flex-col gap-3">
          <div className="border border-[#30363d] rounded-lg bg-[#0d1117] p-3 text-left relative flex-1">
            <div className="absolute top-2 right-2 flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 bg-[#8b949e] rounded-full inline-block" />
              <span className="text-[8px] font-mono text-[#8b949e]">iam02 / README.md</span>
            </div>
            
            <h3 className="text-white text-xs font-bold border-b border-[#21262d] pb-1.5 flex items-center gap-1 text-[11px] uppercase tracking-wider text-rose-400">
              <Sparkles className="w-3.5 h-3.5 text-amber-400" /> Professional Identity
            </h3>

            <div className="mt-2.5 space-y-2 font-mono text-[10px]">
              <div className="bg-[#161b22] px-3 py-2 rounded-lg border border-[#30363d] relative overflow-hidden group">
                <div className="absolute right-2 top-2 text-[#8b949e]/30 group-hover:text-blue-400/50 transition-colors duration-300">
                  <Code className="w-4 h-4" />
                </div>
                <div className="text-[13px] font-bold text-white tracking-tight">Akshaya Thatikonda</div>
                <p className="text-[#8b949e] leading-snug text-[9px] mt-0.5">Full-Stack Developer • Open Source Contributor • UI Craftsman</p>
                <div className="text-amber-400 text-[10px] font-bold mt-2.5 flex items-center gap-1">
                  🚀 Building real products from day one
                </div>
              </div>

              <div className="grid grid-cols-2 gap-2 mt-2">
                <div className="bg-[#161b22]/70 p-2 rounded-md border border-[#21262d] flex items-center gap-2">
                  <span className="text-emerald-400 text-xs font-bold">21</span>
                  <div className="leading-tight">
                    <div className="text-[8px] text-white/80 font-bold">Public Repos</div>
                    <div className="text-[7px] text-[#8b949e]">GitHub active codebase</div>
                  </div>
                </div>
                <div className="bg-[#161b22]/70 p-2 rounded-md border border-[#21262d] flex items-center gap-2">
                  <span className="text-purple-400 text-xs font-bold">10+</span>
                  <div className="leading-tight">
                    <div className="text-[8px] text-white/80 font-bold">Followers</div>
                    <div className="text-[7px] text-[#8b949e]">Community developers</div>
                  </div>
                </div>
              </div>

            </div>
          </div>
        </div>

      </div>

      {/* Active commit logs layout inside frame mockup */}
      <div className="border-t border-[#21262d] pt-3 mt-2 flex justify-between items-center text-[10px] text-[#8b949e] font-mono">
        <div className="flex gap-2">
          <span>204 Contributions in 2026</span>
        </div>
        <div className="flex items-center gap-1 text-[#58a6ff] hover:underline cursor-pointer">
          <span>View Github Profile</span>
          <ExternalLink className="w-2.5 h-2.5" />
        </div>
      </div>
    </div>
  );
};


// ==========================================
// 3. CAMPUSMITRA - PORTAL LOGIN COMPONENT
// ==========================================
export const CampusMitraAuthMockup: React.FC = () => {
  return (
    <div className="w-full h-full min-h-[300px] bg-white text-neutral-900 rounded-[20px] overflow-hidden shadow-2xl border border-gray-100 flex flex-col md:flex-row font-sans">
      
      {/* Left branding blue pane */}
      <div className="w-full md:w-[42%] bg-gradient-to-br from-blue-700 to-indigo-800 text-white p-5 flex flex-col justify-between">
        <div className="flex items-center gap-2">
          <div className="w-7 h-7 bg-white/10 rounded-lg flex items-center justify-center border border-white/20">
            <GraduationCap className="w-4 h-4 text-white" />
          </div>
          <span className="font-extrabold text-xs tracking-wider uppercase">CampusMitra</span>
        </div>

        <div className="my-[auto] text-left space-y-3 pt-6 pb-6">
          <h3 className="text-base font-black leading-tight">Your Entire Campus Lifestyle, Simplified.</h3>
          <p className="text-[9px] text-white/70 font-light leading-relaxed">
            Unified dashboard engineered for digital student helper hubs. Let's make campus engagement cleaner!
          </p>
          
          <ul className="space-y-1.5 pt-2">
            <li className="flex items-center gap-2 text-[9px] text-white/90">
              <span className="w-1.5 h-1.5 bg-blue-300 rounded-full" />
              <span>Borrow & Rent items peer-to-peer</span>
            </li>
            <li className="flex items-center gap-2 text-[9px] text-white/90">
              <span className="w-1.5 h-1.5 bg-amber-300 rounded-full" />
              <span>Connect with vetted peer tutors</span>
            </li>
            <li className="flex items-center gap-2 text-[9px] text-white/90">
              <span className="w-1.5 h-1.5 bg-green-300 rounded-full" />
              <span>Smart AI matching for lost things</span>
            </li>
          </ul>
        </div>

        <div className="text-[7.5px] text-white/40 tracking-wider uppercase font-semibold">Academic Gateway v2.4</div>
      </div>

      {/* Right form input pane */}
      <div className="flex-1 bg-white p-5 flex flex-col justify-between text-left">
        <div className="flex justify-end gap-1.5">
          <button className="text-[9px] font-bold text-blue-600 border-b-2 border-blue-600 pb-0.5 px-1.5">Login</button>
          <button className="text-[9px] text-neutral-400 hover:text-neutral-600 pb-0.5 px-1.5">Register</button>
        </div>

        <div className="my-auto space-y-3 max-w-xs pt-3 pb-3">
          <div className="space-y-1">
            <h4 className="text-sm font-bold text-neutral-800">Welcome Back</h4>
            <p className="text-[10px] text-neutral-400 font-light">Please enter academic credentials block to sign-up.</p>
          </div>

          <div className="space-y-2">
            <div>
              <label className="block text-[8px] uppercase tracking-wider text-neutral-500 font-semibold mb-0.5">College Email</label>
              <input 
                type="text" 
                readOnly 
                value="akshaya@college.edu.in" 
                className="w-full bg-neutral-50 text-[10px] px-2.5 py-1.5 rounded-md border border-neutral-200 text-neutral-700 outline-none select-none cursor-default" 
              />
            </div>
            <div>
              <label className="block text-[8px] uppercase tracking-wider text-neutral-500 font-semibold mb-0.5">Academic Password</label>
              <input 
                type="password" 
                readOnly 
                value="••••••••••••" 
                className="w-full bg-neutral-50 text-[10px] px-2.5 py-1.5 rounded-md border border-neutral-200 text-neutral-400 outline-none select-none cursor-default" 
              />
            </div>
          </div>

          <button className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-1.5 rounded-md text-[10px] transition-all shadow-md shadow-blue-200">
            Log In securely
          </button>
        </div>

        <div className="text-[8px] text-neutral-400 font-light text-center">
          Shielded by encrypted university directory sign-in mechanisms.
        </div>
      </div>

    </div>
  );
};


// ==========================================
// 4. CAMPUSMITRA - BORROW AND RENT FEATURE
// ==========================================
export const CampusMitraBorrowMockup: React.FC = () => {
  const [items, setItems] = useState([
    { id: 1, name: "Casio scientific calculator", category: "Electronics", price: "₹10 / day", status: "Reserved", action: "Release" },
    { id: 2, name: "Chemistry Blue Apron", category: "Lab Equipment", price: "₹40 / day", status: "Available", action: "Rent Now" },
    { id: 3, name: "Standard Drafter kit", category: "Other Tools", price: "₹20 / day", status: "Reserved", action: "Release" }
  ]);

  const handleAction = (id: number) => {
    setItems(items.map(item => {
      if (item.id === id) {
        const isReserved = item.status === "Reserved";
        return {
          ...item,
          status: isReserved ? "Available" : "Reserved",
          action: isReserved ? "Rent Now" : "Release"
        };
      }
      return item;
    }));
  };

  return (
    <div className="w-full h-full min-h-[350px] bg-white text-neutral-900 rounded-[20px] p-4 sm:p-5 flex flex-col justify-between overflow-hidden shadow-xl border border-gray-100 font-sans text-left">
      <div>
        {/* Banner */}
        <div className="flex justify-between items-center mb-4 border-b pb-2">
          <div>
            <h3 className="text-xs sm:text-sm font-black text-blue-800 uppercase tracking-tight">Borrow & Rent Hub</h3>
            <p className="text-[9px] text-neutral-500 font-light mt-0.5">Lend underutilized tools to peers dynamically or request what you need.</p>
          </div>
          <span className="bg-blue-50 text-blue-600 text-[8px] px-2 py-0.5 rounded-full font-bold uppercase tracking-wider">
            3 Active Shared Tools
          </span>
        </div>

        {/* Listings Section */}
        <div className="grid grid-cols-1 md:grid-cols-[30%_70%] gap-4">
          
          {/* Left Form preview */}
          <div className="bg-neutral-50 p-2.5 rounded-lg border border-neutral-100 space-y-2">
            <span className="text-[8px] font-bold uppercase tracking-widest text-neutral-500 block">List your unused item</span>
            <div className="space-y-1.5 text-[9px]">
              <div>
                <span className="text-neutral-400 block text-[7.5px] font-semibold">ITEM TITLE</span>
                <div className="bg-white p-1 rounded border border-neutral-200 font-medium text-neutral-600 text-[8.5px]">E.g. Engineering Drafter</div>
              </div>
              <div>
                <span className="text-neutral-400 block text-[7.5px] font-semibold">RENTAL PRICE / DAY</span>
                <div className="bg-white p-1 rounded border border-neutral-200 text-neutral-600 font-medium text-[8.5px]">₹20</div>
              </div>
              <button className="w-full bg-neutral-900 text-white font-bold py-1 rounded text-[8px] tracking-wide uppercase hover:bg-neutral-800 mt-1 transition-all">
                List Item Live
              </button>
            </div>
          </div>

          {/* Right Product Grid */}
          <div className="space-y-2">
            <span className="text-[8px] uppercase tracking-wider text-neutral-400 font-bold block mb-1">Browse Available items</span>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
              {items.map((item) => (
                <div key={item.id} className="bg-white rounded-xl p-2.5 border border-neutral-200/80 shadow-sm flex flex-col justify-between min-h-[140px] hover:border-blue-400/50 transition-all duration-300">
                  <div>
                    <div className="flex justify-between items-center mb-1.5">
                      <span className="text-[7px] uppercase font-bold text-neutral-400 font-mono">{item.category}</span>
                      <span className={`px-1.5 py-0.5 rounded text-[7px] font-bold ${item.status === 'Available' ? 'bg-emerald-50 text-emerald-600' : 'bg-amber-50 text-amber-600'}`}>
                        {item.status}
                      </span>
                    </div>
                    <h4 className="text-[9px] font-bold text-neutral-800 leading-tight mb-1">{item.name}</h4>
                    <span className="text-[8px] font-black text-blue-600">{item.price}</span>
                  </div>
                  
                  <button 
                    onClick={() => handleAction(item.id)}
                    className={`mt-3 w-full py-1 rounded text-[8px] font-black uppercase tracking-wide transition-all ${
                      item.status === 'Available' 
                      ? 'bg-blue-600 text-white hover:bg-blue-700' 
                      : 'bg-neutral-100 text-neutral-600 hover:bg-neutral-200'
                    }`}
                  >
                    {item.action}
                  </button>
                </div>
              ))}
            </div>
          </div>

        </div>
      </div>
      
      <div className="text-[8.5px] text-neutral-400 font-light border-t pt-2 mt-4 flex items-center justify-between">
        <span>🔄 Real-time booking synchronization active</span>
        <span className="text-neutral-500 font-semibold font-mono">2,000+ Students connected</span>
      </div>
    </div>
  );
};


// ==========================================
// 5. CAMPUSMITRA - AI LOST & FOUND COMPONENT MOCKUP
// ==========================================
export const CampusMitraLostFound: React.FC = () => {
  const [showModal, setShowModal] = useState(true);

  return (
    <div className="w-full h-full min-h-[350px] bg-slate-900 border border-slate-800 text-slate-100 rounded-[20px] p-4 sm:p-5 flex flex-col justify-between overflow-hidden shadow-xl relative font-sans text-left">
      
      {/* Sunken background elements */}
      <div className="absolute top-[10%] right-[10%] w-36 h-36 bg-blue-500/10 rounded-full blur-3xl pointer-events-none" />

      <div>
        {/* Header bar */}
        <div className="flex justify-between items-center mb-4 border-b border-slate-800 pb-2.5">
          <div>
            <h3 className="text-xs sm:text-sm font-black text-blue-400 tracking-tight uppercase">AI Lost & Found Matcher</h3>
            <p className="text-[9px] text-slate-400 font-light mt-0.5">Smart neural matching instantly pairs reported items with lost announcements.</p>
          </div>
          <span className="bg-blue-950/60 border border-blue-950 text-blue-300 text-[8px] px-2.5 py-0.5 rounded-full font-bold uppercase tracking-wider font-mono">
            Smart Matching Scan
          </span>
        </div>

        {/* Dashboard layout content */}
        <div className="grid grid-cols-1 md:grid-cols-[30%_70%] gap-4">
          
          {/* Main dashboard forms (Inactive representation in background of modal) */}
          <div className="bg-slate-950/80 p-2.5 rounded-lg border border-slate-800 space-y-2 opacity-50 select-none">
            <span className="text-[7.5px] font-bold text-slate-400 block tracking-widest uppercase">Report Missing Object</span>
            <div className="space-y-1.5 text-[8.5px]">
              <div className="w-full h-6 bg-slate-900 rounded border border-slate-800 mb-1" />
              <div className="w-full h-6 bg-slate-900 rounded border border-slate-800" />
            </div>
          </div>

          <div className="space-y-2 opacity-50 select-none">
            <span className="text-[8px] text-slate-400 font-bold block uppercase tracking-wider">Recent Postings</span>
            <div className="grid grid-cols-2 gap-2 text-[8.5px]">
              <div className="bg-slate-950/40 p-2 rounded-lg border border-slate-800">
                <span className="font-bold block">laptop charger</span>
                <span className="text-slate-500 text-[7px]">Reported: Apr 19 • CM Block</span>
              </div>
              <div className="bg-slate-950/40 p-2 rounded-lg border border-slate-800">
                <span className="font-bold block">Air Pods pro</span>
                <span className="text-slate-500 text-[7px]">Reported: Apr 20 • Library</span>
              </div>
            </div>
          </div>

        </div>
      </div>

      {/* AI matching popup modal over the screen (Center-pinned styled mockup modal) */}
      {showModal && (
        <div className="absolute inset-0 bg-slate-950/65 backdrop-blur-sm flex items-center justify-center p-3 z-30">
          <div className="bg-slate-950 border-2 border-blue-500/50 max-w-sm w-full rounded-xl p-4 sm:p-5 shadow-2xl shadow-blue-500/10 text-left relative flex flex-col justify-between">
            
            {/* Small glowing dot */}
            <div className="absolute top-4 right-4 text-slate-600 hover:text-slate-400 cursor-pointer" onClick={() => setShowModal(false)}>
              ✕
            </div>

            <div>
              <div className="flex items-center gap-2 mb-3.5">
                <div className="w-6 h-6 bg-emerald-500/10 rounded-full flex items-center justify-center text-emerald-400">
                  <Sparkles className="w-3.5 h-3.5 animate-pulse" />
                </div>
                <div className="leading-tight">
                  <h4 className="text-[11px] font-bold text-white font-mono uppercase tracking-wide">AI Match Found!</h4>
                  <span className="text-[7px] uppercase font-mono tracking-widest text-emerald-400 font-black">Confidence: 98% (High Match)</span>
                </div>
              </div>

              <div className="bg-emerald-950/30 border border-emerald-900/30 rounded-lg p-3 space-y-1 mt-1 mb-4">
                <div className="flex justify-between items-center text-[7.5px] uppercase font-bold text-slate-400 font-mono">
                  <span>LOST ITEM REPORT</span>
                  <span className="text-[#c9d1d9]">vs MATCHING RECORD</span>
                </div>
                <div className="text-[11px] font-bold text-white leading-tight mt-1">laptop charger (Black, Lenovo)</div>
                <p className="text-[8.5px] text-slate-300 font-light">
                  Spotted near computer lab tables. The AI matched similarity keywords, photo hashes, and timestamp values.
                </p>
              </div>
            </div>

            <div className="flex gap-2">
              <button 
                onClick={() => setShowModal(false)}
                className="flex-1 bg-slate-900 hover:bg-slate-850 text-slate-300 border border-slate-800 text-[9.5px] font-semibold py-1.5 rounded-md transition-all uppercase tracking-wider"
              >
                Close Dialog
              </button>
              <a 
                href="https://wa.me/#"
                className="flex-1 bg-emerald-600 hover:bg-emerald-500 text-white text-[9.5px] font-bold py-1.5 rounded-md text-center transition-all flex items-center justify-center gap-1 uppercase tracking-wider shadow-md shadow-emerald-900/20"
              >
                <MessageCircle className="w-3 h-3 text-white fill-white" />
                <span>Chat WhatsApp</span>
              </a>
            </div>

          </div>
        </div>
      )}

      {/* Footer bar */}
      <div className="text-[8px] text-slate-500 border-t border-slate-900 pt-2 mt-4 flex items-center justify-between">
        <span>⚡ Automatically scans matching parameters upon submission</span>
        <span className="text-slate-400 font-bold cursor-pointer hover:underline" onClick={() => setShowModal(true)}>Open Modal</span>
      </div>
    </div>
  );
};


// ==========================================
// 6. CAMPUSMITRA - MAIN HOMEPAGE COMPONENT MOCKUP
// ==========================================
export const CampusMitraHomeMockup: React.FC = () => {
  return (
    <div className="w-full h-full min-h-[350px] bg-slate-50 text-slate-900 p-4 sm:p-5 flex flex-col justify-between overflow-hidden shadow-xl rounded-[20px] sm:rounded-[30px] border border-gray-100 font-sans text-left">
      {/* Top Navbar */}
      <div className="flex justify-between items-center border-b pb-2 mb-3">
        <div className="flex items-center gap-1.5">
          <div className="w-5.5 h-5.5 bg-blue-600 rounded-lg flex items-center justify-center text-white font-bold shadow-md shadow-blue-500/20 text-xs">
            C
          </div>
          <span className="font-extrabold text-[11px] uppercase tracking-wider text-slate-800">CampusMitra</span>
        </div>
        
        <div className="hidden md:flex gap-3 text-[9px] text-slate-500 uppercase tracking-widest font-bold">
          <span className="text-blue-600">Home</span>
          <span>Rent Tools</span>
          <span>Peer Tutors</span>
          <span>Lost & Found</span>
        </div>

        <div className="flex items-center gap-2">
          <div className="flex items-center gap-1 bg-white border px-2 py-0.5 rounded-full text-[9px] shadow-sm">
            <span className="w-1.5 h-1.5 bg-emerald-500 rounded-full animate-pulse" />
            <span className="text-slate-700 font-bold">Akshaya</span>
          </div>
          <button className="bg-red-50 hover:bg-red-100 text-red-600 font-semibold px-2.5 py-0.5 rounded-md text-[8.5px] border border-red-100 transition-all">
            Logout
          </button>
        </div>
      </div>

      {/* Hero content */}
      <div className="my-[auto] text-center max-w-sm mx-auto space-y-1.5 pt-3 pb-3">
        <span className="inline-block bg-blue-100 text-blue-700 font-bold uppercase tracking-widest text-[7px] px-2 py-0.5 rounded-full">
          Now Live On Campus
        </span>
        <h2 className="text-base sm:text-lg font-black text-slate-900 leading-tight">
          Your Entire Campus Life, <br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-indigo-600">Simplified.</span>
        </h2>
        <p className="text-[10px] text-slate-500 font-light leading-relaxed">
          Connect with vetted peers, find smart tutors, rent essential tools, and recover lost assets – on a single academic hub.
        </p>
        <div className="pt-2 flex justify-center gap-2">
          <button className="bg-blue-600 hover:bg-blue-700 text-white font-bold text-[9px] uppercase px-3 py-1.5 rounded-full shadow-lg shadow-blue-500/15">
            Go to Dashboard
          </button>
          <button className="bg-white hover:bg-slate-100 text-slate-700 border border-slate-200 font-bold text-[9px] uppercase px-3 py-1.5 rounded-full shadow-sm">
            Explore Features
          </button>
        </div>
      </div>

      {/* High concept teaser blocks */}
      <div className="grid grid-cols-3 gap-2 mt-2 pt-2 border-t">
        <div className="bg-white p-2 rounded-lg border flex flex-col justify-between text-left shadow-sm">
          <span className="text-[14px]">📚</span>
          <div>
            <h4 className="text-[8px] font-bold text-slate-800 mt-1 block">Rent Books</h4>
            <p className="text-[6.5px] text-slate-400 font-light">Lend study material</p>
          </div>
        </div>
        <div className="bg-white p-2 rounded-lg border flex flex-col justify-between text-left shadow-sm">
          <span className="text-[14px]">🎓</span>
          <div>
            <h4 className="text-[8px] font-bold text-slate-800 mt-1 block">Find Tutors</h4>
            <p className="text-[6.5px] text-slate-400 font-light">Interactive lessons</p>
          </div>
        </div>
        <div className="bg-emerald-50 border-emerald-100 p-2 rounded-lg border flex flex-col justify-between text-left shadow-sm">
          <span className="text-[14px]">🔍</span>
          <div>
            <h4 className="text-[8px] font-extrabold text-emerald-800 mt-1 block">AI Matching</h4>
            <p className="text-[6.5px] text-emerald-600 font-light">Recover items instantly</p>
          </div>
        </div>
      </div>
    </div>
  );
};
