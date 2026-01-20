import React, { useState } from 'react';
import { 
  LayoutDashboard, 
  Stethoscope, 
  Wrench, 
  CreditCard, 
  Settings, 
  LogOut, 
  Bell, 
  Search,
  Menu,
  TrainFront
} from 'lucide-react';
import Dashboard from './components/Dashboard';
import Diagnosis from './components/Diagnosis';
import Finance from './components/Finance';
import { Page } from './types';

const App: React.FC = () => {
  const [activePage, setActivePage] = useState<Page>(Page.DASHBOARD);
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);

  const renderContent = () => {
    switch (activePage) {
      case Page.DASHBOARD:
        return <Dashboard />;
      case Page.DIAGNOSIS:
        return <Diagnosis />;
      case Page.FINANCE:
        return <Finance />;
      case Page.SOLUTIONS:
        return (
            <div className="p-6 flex flex-col items-center justify-center h-full text-slate-400 animate-fade-in">
                <div className="bg-white p-6 rounded-full mb-4 shadow-sm border border-slate-100">
                  <Wrench size={48} className="opacity-50 text-slate-500" />
                </div>
                <h3 className="text-xl font-medium text-slate-600">Solutions Base</h3>
                <p className="mt-2 text-sm text-slate-500">Standardized repair solutions database module.</p>
            </div>
        );
      case Page.SETTINGS:
        return (
           <div className="p-6 flex flex-col items-center justify-center h-full text-slate-400 animate-fade-in">
                <div className="bg-white p-6 rounded-full mb-4 shadow-sm border border-slate-100">
                  <Settings size={48} className="opacity-50 text-slate-500" />
                </div>
                <h3 className="text-xl font-medium text-slate-600">System Settings</h3>
                <p className="mt-2 text-sm text-slate-500">User configuration and system preferences.</p>
            </div>
        );
      default:
        return <Dashboard />;
    }
  };

  const NavItem = ({ page, icon: Icon, label }: { page: Page; icon: any; label: string }) => (
    <button
      onClick={() => setActivePage(page)}
      className={`w-full flex items-center space-x-3 px-4 py-3 rounded-lg transition-all duration-200 ${
        activePage === page
          ? 'bg-blue-600 text-white shadow-lg shadow-blue-900/20'
          : 'text-slate-400 hover:bg-slate-800 hover:text-white'
      }`}
    >
      <Icon size={20} />
      <span className="font-medium">{label}</span>
    </button>
  );

  return (
    <div className="flex h-screen bg-slate-50 overflow-hidden font-sans text-slate-900">
      {/* Sidebar */}
      <aside
        className={`${
          isSidebarOpen ? 'w-64' : 'w-0 -ml-64'
        } bg-slate-900 text-white transition-all duration-300 flex flex-col z-20 shadow-xl`}
      >
        <div className="h-16 flex items-center px-6 border-b border-slate-800 bg-slate-950">
          <div className="flex items-center space-x-2 text-blue-400">
            <TrainFront size={28} />
            <span className="text-lg font-bold tracking-tight text-white">CRRC<span className="text-blue-400">.AI</span></span>
          </div>
        </div>

        <div className="flex-1 overflow-y-auto py-6 px-3 space-y-2">
          <div className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-2 px-4">
            Menu
          </div>
          <NavItem page={Page.DASHBOARD} icon={LayoutDashboard} label="Dashboard" />
          <NavItem page={Page.DIAGNOSIS} icon={Stethoscope} label="AI Diagnosis" />
          <NavItem page={Page.SOLUTIONS} icon={Wrench} label="Solutions Base" />
          <NavItem page={Page.FINANCE} icon={CreditCard} label="Financial Services" />
          
          <div className="mt-8 text-xs font-semibold text-slate-500 uppercase tracking-wider mb-2 px-4">
            System
          </div>
          <NavItem page={Page.SETTINGS} icon={Settings} label="Settings" />
        </div>

        <div className="p-4 border-t border-slate-800 bg-slate-950">
          <button className="flex items-center space-x-3 px-4 py-3 w-full text-slate-400 hover:text-white hover:bg-slate-800 rounded-lg transition">
            <LogOut size={20} />
            <span className="font-medium">Sign Out</span>
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <div className="flex-1 flex flex-col h-screen overflow-hidden relative">
        {/* Header */}
        <header className="h-16 bg-white border-b border-slate-200 flex items-center justify-between px-6 shadow-sm z-10">
          <div className="flex items-center">
            <button
              onClick={() => setIsSidebarOpen(!isSidebarOpen)}
              className="p-2 rounded-lg hover:bg-slate-100 text-slate-600 transition"
              aria-label="Toggle Sidebar"
            >
              <Menu size={20} />
            </button>
            <div className="ml-4 relative hidden md:block">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={16} />
              <input 
                type="text" 
                placeholder="Search fault codes, parts..." 
                className="pl-10 pr-4 py-2 bg-slate-50 border border-slate-200 rounded-full text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 w-64 transition"
              />
            </div>
          </div>

          <div className="flex items-center space-x-4">
            <button className="relative p-2 rounded-lg hover:bg-slate-100 text-slate-600 transition">
              <Bell size={20} />
              <span className="absolute top-2 right-2 w-2 h-2 bg-red-500 rounded-full border border-white"></span>
            </button>
            <div className="flex items-center space-x-3 border-l border-slate-200 pl-4">
               <div className="text-right hidden sm:block">
                 <div className="text-sm font-semibold text-slate-800">Zhang Wei</div>
                 <div className="text-xs text-slate-500">Service Manager</div>
               </div>
               <div className="w-9 h-9 bg-blue-100 rounded-full flex items-center justify-center text-blue-600 font-bold border border-blue-200 shadow-sm">
                 ZW
               </div>
            </div>
          </div>
        </header>

        {/* Page Content */}
        <main className="flex-1 overflow-y-auto bg-slate-50/50 relative">
           {renderContent()}
        </main>
      </div>
    </div>
  );
};

export default App;