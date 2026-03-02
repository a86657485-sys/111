import React, { useState } from 'react';
import { SupermarketProvider } from './context/SupermarketContext';
import RoleSelection from './components/RoleSelection';
import ManagerDashboard from './components/ManagerDashboard';
import CustomerView from './components/CustomerView';
import ResearcherView from './components/ResearcherView';
import { Role } from './types';
import { ArrowLeft, RotateCcw, ScanLine, Scan, Ban } from 'lucide-react';
import { useSupermarket } from './context/SupermarketContext';

function AppContent() {
  const [currentRole, setCurrentRole] = useState<Role>(null);
  const { resetSimulation, codingMode, toggleCodingMode } = useSupermarket();

  const handleBack = () => {
    setCurrentRole(null);
  };

  const handleReset = () => {
    if (confirm('确定要重置所有数据（库存、销售、购物车）吗？')) {
      resetSimulation();
      setCurrentRole(null);
    }
  };

  if (!currentRole) {
    return <RoleSelection onSelectRole={setCurrentRole} />;
  }

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col">
      <nav className="bg-white border-b border-slate-200 sticky top-0 z-40 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <button 
              onClick={handleBack}
              className="p-2 hover:bg-slate-100 rounded-lg text-slate-600 transition-colors flex items-center gap-2"
            >
              <ArrowLeft className="w-5 h-5" />
              <span className="font-medium hidden sm:inline">切换角色</span>
            </button>
            <div className="h-6 w-px bg-slate-200 hidden sm:block" />
            <span className="font-semibold text-slate-900 truncate">
              {currentRole === 'manager' && '超市负责人仪表盘'}
              {currentRole === 'customer' && '顾客购物界面'}
              {currentRole === 'researcher' && '市场调研分析'}
            </span>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={toggleCodingMode}
              className={`flex items-center gap-2 px-3 py-1.5 rounded-full text-sm font-bold transition-all ${
                codingMode 
                  ? 'bg-blue-100 text-blue-700 border border-blue-200' 
                  : 'bg-orange-100 text-orange-700 border border-orange-200'
              }`}
              title={codingMode ? "当前：有编码模式 (高效)" : "当前：无编码模式 (低效)"}
            >
              {codingMode ? <ScanLine className="w-4 h-4" /> : <Ban className="w-4 h-4" />}
              <span className="hidden sm:inline">{codingMode ? '有编码模式' : '无编码模式'}</span>
            </button>

            <div className="h-6 w-px bg-slate-200" />

            <button 
              onClick={handleReset}
              className="p-2 hover:bg-red-50 text-slate-400 hover:text-red-600 rounded-lg transition-colors flex items-center gap-2 text-sm"
              title="重置模拟"
            >
              <RotateCcw className="w-4 h-4" />
              <span className="hidden sm:inline">重置</span>
            </button>
          </div>
        </div>
      </nav>

      <main className="flex-1 overflow-hidden">
        {currentRole === 'manager' && <ManagerDashboard />}
        {currentRole === 'customer' && <CustomerView />}
        {currentRole === 'researcher' && <ResearcherView />}
      </main>
    </div>
  );
}

export default function App() {
  return (
    <SupermarketProvider>
      <AppContent />
    </SupermarketProvider>
  );
}
