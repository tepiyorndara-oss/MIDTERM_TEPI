import React, { useContext, useState } from 'react';
import { AppContext } from '../../context/AppContext';
import { 
  Bell, 
  User, 
  DollarSign, 
  ShoppingBag, 
  Package, 
  Users, 
  TrendingUp, 
  X, 
  Mail, 
  Lock,
  ArrowUpRight,
  ArrowDownLeft,

} from 'lucide-react';

const Dashboard = () => {
  const context = useContext(AppContext) || {};
  const products = context.products || [];
  const orders = context.orders || [
    { id: '#ORD-092', customer: 'Sokha N.', amount: 12.50, status: 'Completed' },
    { id: '#ORD-093', customer: 'Minea K.', amount: 8.00, status: 'Pending' },
    { id: '#ORD-094', customer: 'Rath T.', amount: 15.50, status: 'Processing' },
  ];

  const totalRevenue = orders.reduce((sum, ord) => sum + Number(ord.amount || ord.total || 0), 0) || 4850.00;

  // State for interactive chart effects
  const [activePoint, setActivePoint] = useState({ day: 'Thu', revenue: '$2,400', x: 410, y: 70 });

  // State for controlling Login Modal visibility
  const [isLoginOpen, setIsLoginOpen] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleLoginSubmit = (e) => {
    e.preventDefault();
    alert(`Logging in with: ${email}`);
    setIsLoginOpen(false);
  };

  const chartPoints = [
    { day: 'Mon', revenue: '$1,480', x: 50, y: 140 },
    { day: 'Tue', revenue: '$2,100', x: 170, y: 100 },
    { day: 'Wed', revenue: '$1,950', x: 290, y: 110 },
    { day: 'Thu', revenue: '$2,400', x: 410, y: 70 },
    { day: 'Fri', revenue: '$3,100', x: 530, y: 50 },
    { day: 'Sat', revenue: '$3,800', x: 650, y: 30 },
  ];

  return (
    <div className="space-y-6 animate-fadeIn transition-all duration-300 relative">
      
      {/* HEADER*/}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <span className="text-xs font-semibold uppercase tracking-widest text-[#7F8C7D]">SEAN SKIN Analytics</span>
          <h1 className="text-3xl font-Sans font-bold text-[#2D312E] tracking-tight mt-0.5">
            Dashboard Overview
          </h1>
          <p className="text-xs text-gray-500 mt-1">
            Welcome back to SEAN SKIN Time Admin Panel
          </p>
        </div>

        {/* NOTIFICATION & ADMIN USER PROFILE */}
        <div className="flex items-center space-x-4 self-end sm:self-auto">
          
          <div className="relative cursor-pointer group p-2 rounded-xl hover:bg-gray-100 transition-all duration-200">
            <Bell className="w-5 h-5 text-gray-600 transition-transform duration-200 group-hover:scale-110" />
            <span className="absolute top-1 right-1 bg-red-500 text-white text-[10px] font-bold w-4 h-4 rounded-full flex items-center justify-center shadow-sm animate-pulse">
              3
            </span>
          </div>

          <div className="h-8 w-[1px] bg-gray-200"></div>

         
          <div 
            onClick={() => setIsLoginOpen(true)}
            className="flex items-center space-x-3 cursor-pointer group hover:bg-sky-50/60 p-1.5 rounded-xl transition-all"
          >
            <div className="text-right hidden sm:block">
              <p className="text-xs font-bold text-gray-900 group-hover:text-[#0284C7] transition-colors">Admin User</p>
              <p className="text-[11px] text-gray-500 font-medium">Store Manager</p>
            </div>
            <div className="w-10 h-10 rounded-full bg-cyan-100 border border-cyan-200 text-cyan-800 flex items-center justify-center font-bold text-sm shadow-sm transition-transform duration-300 group-hover:scale-105">
              <User className="w-5 h-5 text-cyan-700" />
            </div>
          </div>
        </div>
      </div>


      {/* STAT CARDS */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
        <div className="bg-white p-5 rounded-2xl border border-gray-100 shadow-sm relative overflow-hidden transition-all duration-300 hover:shadow-lg hover:-translate-y-1.5 hover:border-cyan-200 group">
          <div className="flex justify-between items-start">
            <div className="p-2.5 bg-cyan-50 rounded-xl text-cyan-700 transition-transform duration-300 group-hover:scale-110">
              <DollarSign className="w-5 h-5" />
            </div>
            <span className="inline-flex items-center text-xs font-semibold px-2 py-0.5 rounded-full bg-cyan-50 text-cyan-600"><ArrowUpRight className="w-3 h-3" />12.5%</span>
          </div>
          <div className="mt-4">
            <h2 className="text-2xl font-extrabold text-gray-950">${totalRevenue.toLocaleString(undefined, {minimumFractionDigits: 2})}</h2>
            <p className="text-xs text-gray-500 mt-1 font-medium">Total Revenue</p>
          </div>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-gray-100 shadow-sm relative overflow-hidden transition-all duration-300 hover:shadow-lg hover:-translate-y-1.5 hover:border-cyan-200 group">
          <div className="flex justify-between items-start">
            <div className="p-2.5 bg-cyan-50 rounded-xl text-cyan-700 transition-transform duration-300 group-hover:scale-110">
              <ShoppingBag className="w-5 h-5" />
            </div>
            <span className="inline-flex items-center text-xs font-semibold px-2 py-0.5 rounded-full bg-cyan-50 text-cyan-600"><ArrowUpRight className="w-3 h-3" /> 8.2%</span>
          </div>
          <div className="mt-4">
            <h2 className="text-2xl font-extrabold text-gray-950">{orders.length > 3 ? orders.length : 156}</h2>
            <p className="text-xs text-gray-500 mt-1 font-medium">Total Orders</p>
          </div>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-gray-100 shadow-sm relative overflow-hidden transition-all duration-300 hover:shadow-lg hover:-translate-y-1.5 hover:border-cyan-200 group">
          <div className="flex justify-between items-start">
            <div className="p-2.5 bg-cyan-50 rounded-xl text-cyan-700 transition-transform duration-300 group-hover:scale-110">
              <Package className="w-5 h-5" />
            </div>
            <span className="inline-flex items-center text-xs font-semibold px-2 py-0.5 rounded-full bg-cyan-50 text-cyan-600"><ArrowUpRight className="w-3 h-3" /> 2.4%</span>
          </div>
          <div className="mt-4">
            <h2 className="text-2xl font-extrabold text-gray-950">{products.length || 24}</h2>
            <p className="text-xs text-gray-500 mt-1 font-medium">Total Products</p>
          </div>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-gray-100 shadow-sm relative overflow-hidden transition-all duration-300 hover:shadow-lg hover:-translate-y-1.5 hover:border-rose-200 group">
          <div className="flex justify-between items-start">
            <div className="p-2.5 bg-cyan-50 rounded-xl text-cyan-700 transition-transform duration-300 group-hover:scale-110">
              <Users className="w-5 h-5" />
            </div>
            <span className="inline-flex items-center text-xs font-semibold px-2 py-0.5 rounded-full bg-rose-50 text-rose-600"><ArrowDownLeft className="w-3 h-3" /> 1.5%</span>
          </div>
          <div className="mt-4">
            <h2 className="text-2xl font-extrabold text-gray-950">89</h2>
            <p className="text-xs text-gray-500 mt-1 font-medium">Total Customers</p>
          </div>
        </div>
      </div>


      {/* REVENUE OVERVIEW GRAPH */}
      <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm transition-all duration-300 hover:shadow-md">
        <h3 className="text-sm font-bold text-gray-800 mb-6 flex items-center justify-between">
          <span className="flex items-center gap-2">
            <TrendingUp className="w-4 h-4 text-[#0EA5E9]" />
            Revenue Overview (Last 7 Days)
          </span>
          <span className="text-xs text-cyan-600 font-medium bg-cyan-50 px-2.5 py-1 rounded-full">Interactive Chart</span>
        </h3>
        <div className="relative h-64 w-full">
          <svg className="w-full h-full overflow-visible" viewBox="0 0 700 200" preserveAspectRatio="none">
            <defs>
              <linearGradient id="chartGradient" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#0EA5E9" stopOpacity="0.3" />
                <stop offset="100%" stopColor="#0EA5E9" stopOpacity="0.0" />
              </linearGradient>
            </defs>
            <line x1="0" y1="40" x2="700" y2="40" stroke="#F0F0F0" strokeDasharray="4 4" />
            <line x1="0" y1="90" x2="700" y2="90" stroke="#F0F0F0" strokeDasharray="4 4" />
            <line x1="0" y1="140" x2="700" y2="140" stroke="#F0F0F0" strokeDasharray="4 4" />
            <path d="M 50 140 Q 170 100, 290 110 T 530 50 T 650 30 L 650 190 L 50 190 Z" fill="url(#chartGradient)" />
            <path d="M 50 140 Q 170 100, 290 110 T 530 50 T 650 30" fill="none" stroke="#0EA5E9" strokeWidth="3" />
            <line x1={activePoint.x} y1="0" x2={activePoint.x} y2="190" stroke="#0EA5E9" strokeDasharray="2 2" strokeWidth="1.5" opacity="0.6" />
            {chartPoints.map((pt, idx) => (
              <g key={idx} className="cursor-pointer" onClick={() => setActivePoint(pt)}>
                <circle cx={pt.x} cy={pt.y} r={activePoint.day === pt.day ? "7" : "4"} fill="#0EA5E9" />
                <circle cx={pt.x} cy={pt.y} r="14" fill="transparent" />
              </g>
            ))}
          </svg>
          <div 
            className="absolute bg-white border border-gray-100 shadow-2xl rounded-xl p-3 text-xs pointer-events-none transition-all duration-300 z-10"
            style={{ left: `${(activePoint.x / 700) * 100}%`, top: `${(activePoint.y / 200) * 100 - 35}%`, transform: 'translate(-50%, -100%)' }}
          >
            <p className="font-semibold text-gray-500">{activePoint.day}</p>
            <p className="font-extrabold text-[#0EA5E9] text-sm mt-0.5">Revenue : {activePoint.revenue}</p>
          </div>
        </div>
      </div>


      {/* LOGIN MODAL POPUP */}
      {isLoginOpen && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 animate-fadeIn">
          <div className="bg-white rounded-2xl p-8 w-full max-w-md shadow-2xl border border-gray-100 relative">
            <button 
              onClick={() => setIsLoginOpen(false)}
              className="absolute top-4 right-4 text-gray-400 hover:text-gray-700 font-bold"
            >
              <X className="w-5 h-5" />
            </button>
            <div className="text-center mb-6">
              <h2 className="text-xl font-bold text-gray-900">Admin Login</h2>
              <p className="text-xs text-gray-500 mt-1">Sign in to manage SEAN SKIN Panel</p>
            </div>
            
            <form onSubmit={handleLoginSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-gray-700 mb-1">Email Address</label>
                <div className="relative">
                  <span className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-gray-400">
                    <Mail className="w-4 h-4" />
                  </span>
                  <input 
                    type="email" 
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="admin@seanskin.com"
                    className="w-full pl-10 pr-4 py-2.5 text-sm rounded-xl border border-gray-200 focus:outline-none focus:border-[#0EA5E9]"
                  />
                </div>
              </div>
              <div>
                <label className="block text-xs font-semibold text-gray-700 mb-1">Password</label>
                <div className="relative">
                  <span className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-gray-400">
                    <Lock className="w-4 h-4" />
                  </span>
                  <input 
                    type="password" 
                    required
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="••••••••"
                    className="w-full pl-10 pr-4 py-2.5 text-sm rounded-xl border border-gray-200 focus:outline-none focus:border-[#0EA5E9]"
                  />
                </div>
              </div>
              <button 
                type="submit"
                className="w-full py-3 bg-[#2D312E] text-white text-xs font-bold rounded-xl shadow-md hover:bg-[#4A5568] transition-all"
              >
                Login to Dashboard
              </button>
            </form>
          </div>
        </div>
      )}

    </div>
  );
};

export default Dashboard;
