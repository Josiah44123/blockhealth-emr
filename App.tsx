import React, { useState } from 'react';
import { Activity, Shield, Users, ArrowRightLeft, LogOut, CheckCircle, Box, AlertCircle, Database, Lock, XCircle, FileKey } from 'lucide-react';
import { MOCK_STUDENTS, INITIAL_LOGS, NURSE_NAME, DEMO_STUDENT_ID } from './constants';
import { Role, AccessLog } from './types';
import StudentView from './components/StudentView';
import NurseView from './components/NurseView';
import { Toast, Button } from './components/ui';

const App: React.FC = () => {
  const [currentRole, setCurrentRole] = useState<Role>('LANDING');
  const [accessLogs, setAccessLogs] = useState<AccessLog[]>(INITIAL_LOGS);
  const [toast, setToast] = useState<{ visible: boolean; message: string }>({ visible: false, message: '' });

  const showToast = (message: string) => {
    setToast({ visible: true, message });
    setTimeout(() => setToast(prev => ({ ...prev, visible: false })), 4000);
  };

  const handleNurseUnlock = async (studentId: string) => {
    return new Promise<void>((resolve) => {
      setTimeout(() => {
        const randomHash = '0x' + Array(40).fill(0).map(() => Math.floor(Math.random() * 16).toString(16)).join('');
        const randomBlock = Math.floor(Math.random() * 1000) + 5821;
        
        const newLog: AccessLog = {
          id: `log-${Date.now()}`,
          timestamp: Date.now(),
          staffName: NURSE_NAME,
          studentId: studentId,
          action: 'VIEW_RECORD',
          txHash: `${randomHash.substring(0, 6)}...${randomHash.substring(36)}`,
          blockNumber: randomBlock,
        };

        setAccessLogs(prev => [newLog, ...prev]);
        showToast(`Access Confirmed: Block #${randomBlock}`);
        resolve();
      }, 1500); 
    });
  };

  const LandingPage = () => (
    <div className="min-h-screen flex flex-col bg-slate-50 relative overflow-hidden">
       {/* Background Grid */}
       <div className="absolute inset-0 bg-[linear-gradient(to_right,#e2e8f0_1px,transparent_1px),linear-gradient(to_bottom,#e2e8f0_1px,transparent_1px)] bg-[size:40px_40px] opacity-60 pointer-events-none"></div>

      {/* Header / Hero */}
      <div className="relative z-10 w-full max-w-7xl mx-auto px-6 pt-16 pb-12 text-center">
        <div className="inline-flex items-center gap-2 mb-8 px-4 py-1.5 rounded-full bg-slate-900 text-white text-xs font-mono font-bold tracking-widest uppercase shadow-xl ring-4 ring-slate-100">
           <div className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse shadow-[0_0_10px_#34d399]"></div>
           BlockHealth Network v1.0
        </div>
        <h1 className="text-5xl md:text-7xl font-extrabold text-slate-900 mb-6 tracking-tight leading-tight">
          Sovereign Data.<br/>
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 to-emerald-500">Clinical Precision.</span>
        </h1>
        <p className="text-xl text-slate-500 font-light max-w-2xl mx-auto leading-relaxed">
          A decentralized EMR standard for University Clinics. 
          Solving data fragmentation with blockchain-verified audit trails.
        </p>
      </div>

      {/* The Problem / Solution Context */}
      <div className="relative z-10 w-full max-w-6xl mx-auto px-6 grid md:grid-cols-2 gap-8 mb-20">
        
        {/* The Problem Card */}
        <div className="bg-white rounded-3xl p-8 shadow-xl shadow-slate-200/50 border border-slate-100 relative overflow-hidden group hover:border-red-100 transition-colors">
            <div className="absolute top-0 right-0 p-6 opacity-5 group-hover:opacity-10 transition-opacity">
                <AlertCircle className="w-32 h-32 text-red-500" />
            </div>
            <h3 className="text-lg font-bold text-slate-900 flex items-center gap-2 mb-6">
                <div className="p-2 bg-red-50 text-red-600 rounded-lg">
                    <AlertCircle className="w-5 h-5" />
                </div>
                Current Infrastructure Failures
            </h3>
            <ul className="space-y-4">
                <li className="flex items-start gap-4">
                    <div className="mt-1 p-1 bg-red-50 rounded text-red-500"><Database className="w-4 h-4" /></div>
                    <div>
                        <strong className="block text-slate-900 text-sm">Fragmented Silos</strong>
                        <p className="text-sm text-slate-500">Student health records are trapped in isolated university servers, lost upon graduation.</p>
                    </div>
                </li>
                <li className="flex items-start gap-4">
                    <div className="mt-1 p-1 bg-red-50 rounded text-red-500"><Lock className="w-4 h-4" /></div>
                    <div>
                        <strong className="block text-slate-900 text-sm">Opaque Access</strong>
                        <p className="text-sm text-slate-500">Administrators often access sensitive data without trace or explicit student consent.</p>
                    </div>
                </li>
            </ul>
        </div>

        {/* The Solution Card */}
        <div className="bg-slate-900 rounded-3xl p-8 shadow-2xl shadow-slate-900/20 border border-slate-800 relative overflow-hidden group">
            <div className="absolute top-0 right-0 p-6 opacity-10 group-hover:opacity-20 transition-opacity">
                <Shield className="w-32 h-32 text-emerald-500" />
            </div>
            <h3 className="text-lg font-bold text-white flex items-center gap-2 mb-6">
                <div className="p-2 bg-emerald-500/10 text-emerald-400 rounded-lg border border-emerald-500/20">
                    <CheckCircle className="w-5 h-5" />
                </div>
                The BlockHealth Protocol
            </h3>
            <ul className="space-y-4">
                <li className="flex items-start gap-4">
                    <div className="mt-1 p-1 bg-emerald-500/10 rounded text-emerald-400"><FileKey className="w-4 h-4" /></div>
                    <div>
                        <strong className="block text-white text-sm">Self-Sovereign Identity</strong>
                        <p className="text-sm text-slate-400">Students hold the decryption keys. Data travels with the user, ensuring lifetime portability.</p>
                    </div>
                </li>
                <li className="flex items-start gap-4">
                    <div className="mt-1 p-1 bg-emerald-500/10 rounded text-emerald-400"><Box className="w-4 h-4" /></div>
                    <div>
                        <strong className="block text-white text-sm">Immutable Ledger</strong>
                        <p className="text-sm text-slate-400">Every record view is signed and hashed on-chain. Audit trails cannot be altered or deleted.</p>
                    </div>
                </li>
            </ul>
        </div>
      </div>

      {/* Role Selection */}
      <div className="w-full max-w-4xl mx-auto px-6 pb-24">
        <div className="text-center mb-10">
             <h2 className="text-2xl font-bold text-slate-900">Select Access Portal</h2>
             <p className="text-slate-500 mt-2">Enter the simulation as a user or administrator</p>
        </div>
        
        <div className="grid md:grid-cols-2 gap-6">
            <button 
            onClick={() => setCurrentRole('STUDENT')}
            className="group relative bg-white p-8 rounded-2xl border border-slate-200 shadow-sm hover:shadow-xl hover:border-emerald-500/30 transition-all duration-300 text-left hover:-translate-y-1"
            >
            <div className="w-12 h-12 bg-emerald-50 rounded-xl flex items-center justify-center mb-6 border border-emerald-100 group-hover:scale-110 transition-transform">
                <Shield className="w-6 h-6 text-emerald-600" />
            </div>
            <h2 className="text-xl font-bold text-slate-900 mb-2">Student Wallet</h2>
            <p className="text-slate-500 mb-6 text-sm">
                View your encrypted health data and audit the access ledger.
            </p>
            <div className="flex items-center text-emerald-600 text-sm font-bold group-hover:gap-2 transition-all">
                Connect Identity <ArrowRightLeft className="ml-2 w-4 h-4" />
            </div>
            </button>

            <button 
            onClick={() => setCurrentRole('NURSE')}
            className="group relative bg-white p-8 rounded-2xl border border-slate-200 shadow-sm hover:shadow-xl hover:border-indigo-500/30 transition-all duration-300 text-left hover:-translate-y-1"
            >
            <div className="w-12 h-12 bg-indigo-50 rounded-xl flex items-center justify-center mb-6 border border-indigo-100 group-hover:scale-110 transition-transform">
                <Users className="w-6 h-6 text-indigo-600" />
            </div>
            <h2 className="text-xl font-bold text-slate-900 mb-2">Clinical Staff</h2>
            <p className="text-slate-500 mb-6 text-sm">
                Request temporary access to patient records via smart contract.
            </p>
            <div className="flex items-center text-indigo-600 text-sm font-bold group-hover:gap-2 transition-all">
                Launch Terminal <ArrowRightLeft className="ml-2 w-4 h-4" />
            </div>
            </button>
        </div>
      </div>
      
      {/* Footer */}
      <div className="border-t border-slate-200 bg-white py-8 text-center">
          <p className="text-xs text-slate-400 font-mono">
              BLOCKHEALTH PROTOTYPE • SECURED BY ETHEREUM (MOCK) • <span className="text-emerald-500">SYSTEM HEALTHY</span>
          </p>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen text-slate-900 font-sans selection:bg-indigo-100 selection:text-indigo-900 bg-slate-50">
      {/* Top Navigation Bar */}
      {currentRole !== 'LANDING' && (
        <header className="bg-white/80 backdrop-blur-md border-b border-slate-200 sticky top-0 z-40">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex justify-between items-center">
            <div className="flex items-center gap-3 cursor-pointer group" onClick={() => setCurrentRole('LANDING')}>
              <div className="bg-slate-900 text-white p-1.5 rounded-lg shadow-sm group-hover:bg-slate-800 transition-colors">
                <Activity className="w-5 h-5" />
              </div>
              <span className="font-bold text-lg text-slate-900 tracking-tight">Block<span className="text-slate-400">Health</span></span>
            </div>
            
            <div className="flex items-center gap-6">
              <div className="hidden md:flex flex-col items-end">
                <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Active Session</span>
                <span className={`font-bold text-sm ${currentRole === 'NURSE' ? 'text-indigo-600' : 'text-emerald-600'}`}>
                  {currentRole === 'NURSE' ? NURSE_NAME : 'Alice Johnson'}
                </span>
              </div>
              <Button 
                variant="outline" 
                onClick={() => setCurrentRole('LANDING')}
                icon={LogOut}
                className="h-9 px-3 text-xs"
              >
                Disconnect
              </Button>
            </div>
          </div>
        </header>
      )}

      {/* Main Content Area */}
      <main className={currentRole !== 'LANDING' ? "max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8" : ""}>
        {currentRole === 'LANDING' && <LandingPage />}
        
        {currentRole === 'NURSE' && (
          <NurseView 
            students={MOCK_STUDENTS} 
            onUnlockRecord={handleNurseUnlock}
            currentNurseName={NURSE_NAME}
          />
        )}
        
        {currentRole === 'STUDENT' && (
          <StudentView 
            student={MOCK_STUDENTS.find(s => s.id === DEMO_STUDENT_ID)!} 
            logs={accessLogs} 
          />
        )}
      </main>

      <Toast message={toast.message} visible={toast.visible} />

      <style>{`
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(8px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .animate-fadeIn {
          animation: fadeIn 0.4s cubic-bezier(0.16, 1, 0.3, 1) forwards;
        }
        .custom-scrollbar::-webkit-scrollbar {
          width: 4px;
        }
        .custom-scrollbar::-webkit-scrollbar-track {
          background: transparent;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb {
          background: #cbd5e1;
          border-radius: 4px;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb:hover {
          background: #94a3b8;
        }
      `}</style>
    </div>
  );
};

export default App;