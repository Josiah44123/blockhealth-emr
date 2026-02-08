import React, { useMemo, useState } from 'react';
import { Shield, Activity, Hash, Clock, User, Lock, Globe, Smartphone, ChevronRight, Download, RefreshCw, FileCheck } from 'lucide-react';
import { Student, AccessLog } from '../types';
import { Card, Badge, Button, Toast } from './ui';

interface StudentViewProps {
  student: Student;
  logs: AccessLog[];
}

const StudentView: React.FC<StudentViewProps> = ({ student, logs }) => {
  const [isExporting, setIsExporting] = useState(false);
  const [toast, setToast] = useState<{visible: boolean, message: string}>({visible: false, message: ''});
  const [isRefreshing, setIsRefreshing] = useState(false);

  const myLogs = useMemo(() => {
    return logs
      .filter((log) => log.studentId === student.id)
      .sort((a, b) => b.timestamp - a.timestamp);
  }, [logs, student.id]);

  const formatDate = (ts: number) => {
    return new Intl.DateTimeFormat('en-US', {
      month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit'
    }).format(new Date(ts));
  };

  const handleExport = () => {
    setIsExporting(true);
    setTimeout(() => {
      setIsExporting(false);
      setToast({visible: true, message: 'Encrypted Health Archive Downloaded'});
      setTimeout(() => setToast({visible: false, message: ''}), 3000);
    }, 1500);
  };

  const handleRefresh = () => {
    setIsRefreshing(true);
    setTimeout(() => setIsRefreshing(false), 1000);
  };

  return (
    <div className="space-y-8 animate-fadeIn max-w-6xl mx-auto">
      {/* Top Section: Digital ID and Quick Stats */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
        
        {/* Digital ID Card */}
        <div className="md:col-span-5 lg:col-span-4">
          <div className="relative h-full min-h-[260px] rounded-2xl overflow-hidden shadow-float transition-all hover:translate-y-[-4px] duration-300 group">
            {/* ID Card Background */}
            <div className="absolute inset-0 bg-slate-900">
              <div className="absolute inset-0 opacity-20 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-emerald-500 via-slate-900 to-slate-900"></div>
              <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-10"></div>
            </div>
            
            {/* ID Card Content */}
            <div className="relative z-10 p-6 h-full flex flex-col text-white">
              <div className="flex justify-between items-start mb-6">
                <div className="flex items-center gap-2 bg-white/10 backdrop-blur-md px-2.5 py-1 rounded border border-white/10">
                  <Globe className="w-3 h-3 text-emerald-400" />
                  <span className="text-[10px] font-mono font-bold tracking-widest uppercase">Universal Health ID</span>
                </div>
                <div className="w-8 h-8 rounded-full bg-white/5 flex items-center justify-center border border-white/10">
                   <Smartphone className="w-4 h-4 opacity-70" />
                </div>
              </div>
              
              <div className="flex items-center gap-5 mb-auto">
                <div className="relative">
                  <img 
                    src={student.photo} 
                    alt={student.name} 
                    className="w-16 h-16 rounded-xl object-cover border border-white/20 shadow-lg"
                  />
                  <div className="absolute -bottom-1 -right-1 bg-emerald-500 rounded-full p-1 border-2 border-slate-900">
                    <Shield className="w-2.5 h-2.5 text-white" />
                  </div>
                </div>
                <div>
                  <h2 className="text-xl font-bold leading-tight">{student.name}</h2>
                  <p className="text-emerald-400 font-mono text-xs mt-1">{student.studentIdNumber}</p>
                </div>
              </div>

              <div className="mt-6 pt-6 border-t border-white/10 grid grid-cols-2 gap-4">
                <div>
                  <span className="text-[10px] uppercase tracking-wider text-slate-400 font-mono">Major</span>
                  <p className="font-semibold text-sm truncate">{student.major}</p>
                </div>
                <div>
                  <span className="text-[10px] uppercase tracking-wider text-slate-400 font-mono">Blood Type</span>
                  <p className="font-semibold text-sm font-mono">{student.record.bloodType}</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Security & Health Stats */}
        <div className="md:col-span-7 lg:col-span-8 flex flex-col gap-6">
          <Card className="flex-1 bg-white">
            <div className="flex items-center justify-between mb-6 pb-6 border-b border-slate-100">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-slate-100 rounded-lg text-slate-700">
                  <Activity className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-bold text-slate-900 text-lg">My Health Record</h3>
                  <p className="text-xs text-slate-500 font-mono">Encrypted • IPFS Hash: #Qm9...7xZ</p>
                </div>
              </div>
              <Button 
                variant="secondary" 
                icon={isExporting ? undefined : Download} 
                onClick={handleExport}
                isLoading={isExporting}
                className="hidden sm:flex"
              >
                {isExporting ? 'Packaging...' : 'Export Keys'}
              </Button>
            </div>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
               <div className="p-4 rounded-lg bg-slate-50 border border-slate-100 transition-colors hover:border-slate-300">
                 <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Primary Diagnosis</span>
                 <p className="text-slate-900 font-bold text-lg mt-1">{student.record.diagnosis}</p>
               </div>
               <div className="p-4 rounded-lg bg-indigo-50 border border-indigo-100 transition-colors hover:border-indigo-200">
                 <span className="text-[10px] font-bold text-indigo-400 uppercase tracking-wider">Active Protocol</span>
                 <p className="text-indigo-900 font-bold text-lg mt-1">{student.record.prescription}</p>
               </div>
            </div>
            <div className="mt-4 p-4 rounded-lg bg-white border border-slate-200 shadow-sm">
              <div className="flex items-start gap-3">
                <FileCheck className="w-4 h-4 text-slate-400 mt-1 flex-shrink-0" />
                <div>
                  <p className="text-sm text-slate-700 leading-relaxed font-medium">
                    "{student.record.notes}"
                  </p>
                  <div className="mt-2 text-xs text-slate-400 font-mono flex items-center gap-2">
                    <Clock className="w-3 h-3" /> Updated: {student.record.lastVisit}
                  </div>
                </div>
              </div>
            </div>
          </Card>
        </div>
      </div>

      {/* Blockchain Ledger */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-3">
          <div className="flex items-center justify-between mb-4">
             <h3 className="text-lg font-bold text-slate-900 flex items-center gap-2">
               <div className="p-1.5 bg-slate-900 text-white rounded">
                 <Hash className="w-4 h-4" />
               </div>
               Access Audit Trail
             </h3>
             <div className="flex items-center gap-3">
                <Button 
                    variant="ghost" 
                    icon={RefreshCw} 
                    className={isRefreshing ? 'animate-spin' : ''}
                    onClick={handleRefresh}
                />
                <Badge color="green">● Live Sync</Badge>
             </div>
          </div>
          
          <Card className="bg-white" noPadding>
            <div className="overflow-x-auto">
              {myLogs.length === 0 ? (
                <div className="p-12 text-center text-slate-400">
                  <div className="w-16 h-16 bg-slate-50 rounded-full flex items-center justify-center mx-auto mb-4 border border-slate-100">
                    <Shield className="w-8 h-8 opacity-20" />
                  </div>
                  <p>No transactions found on chain.</p>
                </div>
              ) : (
                <table className="w-full text-left text-sm">
                  <thead className="bg-slate-50 text-slate-500 font-mono text-xs uppercase tracking-wider border-b border-slate-200">
                    <tr>
                      <th className="px-6 py-4 font-semibold">Block / Time</th>
                      <th className="px-6 py-4 font-semibold">Accessor Identity</th>
                      <th className="px-6 py-4 font-semibold">Action Type</th>
                      <th className="px-6 py-4 font-semibold text-right">Transaction Hash</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {myLogs.map((log) => (
                      <tr key={log.id} className="hover:bg-slate-50 transition-colors group">
                        <td className="px-6 py-4">
                          <div className="flex flex-col">
                            <span className="font-mono text-slate-900 font-medium">#{log.blockNumber}</span>
                            <span className="text-xs text-slate-500">{formatDate(log.timestamp)}</span>
                          </div>
                        </td>
                        <td className="px-6 py-4">
                           <div className="flex items-center gap-3">
                             <div className="w-8 h-8 rounded bg-slate-100 flex items-center justify-center text-slate-500">
                               <User className="w-4 h-4" />
                             </div>
                             <span className="font-medium text-slate-700">{log.staffName}</span>
                           </div>
                        </td>
                        <td className="px-6 py-4">
                          <Badge color={log.action === 'VIEW_RECORD' ? 'brand' : log.action === 'EMERGENCY_ACCESS' ? 'red' : 'gray'}>
                            {log.action.replace('_', ' ')}
                          </Badge>
                        </td>
                        <td className="px-6 py-4 text-right">
                          <div className="inline-flex items-center gap-2 group-hover:bg-white group-hover:shadow-sm px-2 py-1 rounded border border-transparent group-hover:border-slate-200 transition-all">
                             <span className="font-mono text-xs text-slate-500">{log.txHash}</span>
                             <div className="w-1.5 h-1.5 bg-emerald-500 rounded-full"></div>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              )}
            </div>
          </Card>
        </div>
      </div>
      <Toast message={toast.message} visible={toast.visible} />
    </div>
  );
};

export default StudentView;
