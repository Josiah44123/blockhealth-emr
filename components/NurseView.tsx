import React, { useState } from 'react';
import { Search, ChevronRight, Lock, Unlock, FileText, Stethoscope, AlertTriangle, Key, XCircle, Filter, Activity } from 'lucide-react';
import { Student } from '../types';
import { Button, Card, Badge } from './ui';

interface NurseViewProps {
  students: Student[];
  onUnlockRecord: (studentId: string) => Promise<void>;
  currentNurseName: string;
}

type FilterType = 'ALL' | 'AUTHORIZED' | 'PENDING';

const NurseView: React.FC<NurseViewProps> = ({ students, onUnlockRecord, currentNurseName }) => {
  const [selectedStudentId, setSelectedStudentId] = useState<string | null>(null);
  const [hasAccess, setHasAccess] = useState<Record<string, boolean>>({});
  const [isUnlocking, setIsUnlocking] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [filterType, setFilterType] = useState<FilterType>('ALL');

  const selectedStudent = students.find(s => s.id === selectedStudentId);

  // Filter Logic
  const filteredStudents = students.filter(s => {
    const matchesSearch = s.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          s.studentIdNumber.toLowerCase().includes(searchQuery.toLowerCase());
    
    if (!matchesSearch) return false;

    if (filterType === 'AUTHORIZED') return hasAccess[s.id];
    if (filterType === 'PENDING') return !hasAccess[s.id];
    return true;
  });

  const handleUnlockClick = async () => {
    if (!selectedStudentId) return;
    setIsUnlocking(true);
    await onUnlockRecord(selectedStudentId);
    setHasAccess(prev => ({ ...prev, [selectedStudentId]: true }));
    setIsUnlocking(false);
  };

  const isUnlocked = selectedStudentId && hasAccess[selectedStudentId];

  return (
    <div className="flex h-[calc(100vh-140px)] gap-6 animate-fadeIn">
      {/* Sidebar - Patient List */}
      <Card className="w-96 flex flex-col bg-white h-full" noPadding>
        {/* Header Section */}
        <div className="p-4 border-b border-slate-200 bg-white sticky top-0 z-10 space-y-3">
           <div className="flex justify-between items-center">
              <h2 className="font-bold text-slate-900 flex items-center gap-2">
                <div className="w-1.5 h-1.5 bg-indigo-500 rounded-full"></div>
                Patient Index
              </h2>
              <span className="text-xs font-mono text-slate-400 bg-slate-50 px-2 py-0.5 rounded border border-slate-100">
                {filteredStudents.length} Records
              </span>
           </div>
           
           <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-slate-400" />
            <input 
              type="text" 
              placeholder="Search ID or Name..." 
              className="w-full pl-9 pr-4 py-2 text-sm bg-slate-50 border border-slate-200 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition-all placeholder:text-slate-400"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>

          {/* Functional Tabs */}
          <div className="flex p-1 bg-slate-100 rounded-lg">
            {(['ALL', 'AUTHORIZED', 'PENDING'] as FilterType[]).map((tab) => (
              <button
                key={tab}
                onClick={() => setFilterType(tab)}
                className={`flex-1 py-1.5 text-[10px] font-bold rounded-md transition-all ${
                  filterType === tab 
                    ? 'bg-white text-slate-900 shadow-sm' 
                    : 'text-slate-500 hover:text-slate-700'
                }`}
              >
                {tab}
              </button>
            ))}
          </div>
        </div>
        
        {/* List Content */}
        <div className="flex-1 overflow-y-auto p-2 space-y-1 custom-scrollbar bg-slate-50/50">
          {filteredStudents.map(student => (
            <button 
              key={student.id}
              onClick={() => setSelectedStudentId(student.id)}
              className={`w-full text-left p-3 rounded-lg flex items-center transition-all duration-200 border ${
                selectedStudentId === student.id 
                  ? 'bg-white shadow-crisp border-indigo-200 ring-1 ring-indigo-50 relative z-10' 
                  : 'bg-white/50 border-transparent hover:bg-white hover:border-slate-200'
              }`}
            >
              <div className="relative">
                <img src={student.photo} alt="" className="w-10 h-10 rounded-lg object-cover bg-slate-200" />
                {hasAccess[student.id] && (
                  <div className="absolute -top-1 -right-1 w-3 h-3 bg-emerald-500 rounded-full border-2 border-white"></div>
                )}
              </div>
              <div className="flex-1 min-w-0 ml-3">
                <p className={`text-sm font-semibold truncate ${selectedStudentId === student.id ? 'text-slate-900' : 'text-slate-600'}`}>
                  {student.name}
                </p>
                <p className="text-xs text-slate-400 font-mono mt-0.5">{student.studentIdNumber}</p>
              </div>
              {selectedStudentId === student.id && (
                <ChevronRight className="w-4 h-4 text-indigo-500" />
              )}
            </button>
          ))}
          {filteredStudents.length === 0 && (
            <div className="p-8 text-center text-slate-400 flex flex-col items-center">
              <Filter className="w-8 h-8 mb-2 opacity-20" />
              <p className="text-sm font-medium">No results found</p>
              <p className="text-xs">Adjust your filters</p>
            </div>
          )}
        </div>
      </Card>

      {/* Main Clinical View */}
      <div className="flex-1 min-w-0">
        {selectedStudent ? (
          <div className="h-full flex flex-col gap-6">
            {/* Patient Header */}
            <Card className="p-5 flex items-center justify-between border-slate-200">
              <div className="flex items-center gap-5">
                <div className="relative">
                  <img src={selectedStudent.photo} alt="" className="w-16 h-16 rounded-xl object-cover shadow-sm ring-1 ring-slate-100" />
                </div>
                <div>
                   <h1 className="text-2xl font-bold text-slate-900">{selectedStudent.name}</h1>
                   <div className="flex items-center gap-3 mt-1.5">
                      <div className="flex items-center gap-1.5 px-2 py-0.5 bg-slate-100 rounded text-xs font-mono text-slate-600">
                        <Activity className="w-3 h-3 text-slate-400" />
                        {selectedStudent.studentIdNumber}
                      </div>
                      <span className="text-slate-300">|</span>
                      <span className="text-sm text-slate-500 font-medium">{selectedStudent.major}</span>
                   </div>
                </div>
              </div>
              
              <div className="flex flex-col items-end">
                {isUnlocked ? (
                  <div className="flex items-center gap-2">
                    <span className="flex h-2 w-2">
                      <span className="animate-ping absolute inline-flex h-2 w-2 rounded-full bg-emerald-400 opacity-75"></span>
                      <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
                    </span>
                    <span className="text-sm font-bold text-slate-700">Decrypted</span>
                  </div>
                ) : (
                  <div className="flex items-center gap-2 text-amber-600">
                    <Lock className="w-4 h-4" />
                    <span className="text-sm font-bold">Encrypted</span>
                  </div>
                )}
                <span className="text-[10px] font-mono text-slate-400 mt-1">
                   {isUnlocked ? 'Session Active' : 'Key Required'}
                </span>
              </div>
            </Card>

            {/* Content Area */}
            <div className="flex-1 relative rounded-xl overflow-hidden border border-slate-200 bg-slate-50/50">
               {/* Blurred Content Underlay */}
               <div className={`p-8 h-full transition-all duration-700 ${isUnlocked ? 'opacity-100' : 'opacity-40 blur-md grayscale pointer-events-none'}`}>
                 <div className="grid grid-cols-2 gap-6 h-full">
                   
                   {/* Clinical Data */}
                   <div className="space-y-6">
                      <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
                        <div className="flex items-center gap-2 mb-4">
                           <FileText className="w-5 h-5 text-indigo-500" />
                           <h3 className="font-bold text-slate-800">Primary Diagnosis</h3>
                        </div>
                        <p className="text-2xl font-bold text-slate-900">{selectedStudent.record.diagnosis}</p>
                        <div className="mt-4 pt-4 border-t border-slate-100 flex justify-between items-center">
                          <span className="text-xs font-bold text-slate-400 uppercase">Protocol</span>
                          <span className="text-sm font-mono bg-indigo-50 text-indigo-700 px-2 py-1 rounded">
                            {selectedStudent.record.prescription}
                          </span>
                        </div>
                      </div>

                      <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
                        <h3 className="text-sm font-bold text-slate-400 uppercase tracking-wider mb-3">Clinical Notes</h3>
                        <p className="text-slate-700 leading-relaxed text-sm font-medium">
                          "{selectedStudent.record.notes}"
                        </p>
                      </div>
                   </div>

                   {/* Vitals / Alerts */}
                   <div className="space-y-6">
                      <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
                        <div className="flex items-center gap-2 mb-4 text-rose-600">
                           <AlertTriangle className="w-5 h-5" />
                           <h3 className="font-bold">Medical Alerts</h3>
                        </div>
                         <div className="flex flex-wrap gap-2">
                           {selectedStudent.record.allergies.map(a => (
                             <span key={a} className="px-3 py-1.5 bg-rose-50 text-rose-700 border border-rose-100 rounded-lg text-sm font-bold">
                               {a}
                             </span>
                           ))}
                         </div>
                      </div>

                      <div className="grid grid-cols-2 gap-4">
                         <div className="bg-slate-100 p-4 rounded-xl text-center">
                            <span className="text-xs text-slate-500 uppercase font-bold">Blood Type</span>
                            <p className="text-xl font-mono font-bold text-slate-800 mt-1">{selectedStudent.record.bloodType}</p>
                         </div>
                         <div className="bg-slate-100 p-4 rounded-xl text-center">
                            <span className="text-xs text-slate-500 uppercase font-bold">Last Visit</span>
                            <p className="text-xl font-mono font-bold text-slate-800 mt-1">{selectedStudent.record.lastVisit.split('-')[1]}/{selectedStudent.record.lastVisit.split('-')[2]}</p>
                         </div>
                      </div>
                   </div>
                 </div>
               </div>

               {/* Locked Overlay */}
               {!isUnlocked && (
                 <div className="absolute inset-0 z-20 flex flex-col items-center justify-center bg-white/50 backdrop-blur-sm">
                    <div className="bg-white p-8 rounded-2xl shadow-2xl border border-slate-200 max-w-sm w-full text-center">
                       <div className="w-16 h-16 bg-amber-50 rounded-full flex items-center justify-center mx-auto mb-6 ring-4 ring-amber-50/50">
                         <Key className="w-8 h-8 text-amber-500" />
                       </div>
                       <h3 className="text-xl font-bold text-slate-900 mb-2">Private Medical Data</h3>
                       <p className="text-slate-500 mb-6 text-sm leading-relaxed">
                         Access is restricted to authorized personnel. 
                         Unlocking will broadcast an immutable access event to the network.
                       </p>
                       
                       <Button 
                         variant="primary" 
                         className="w-full justify-center py-3"
                         onClick={handleUnlockClick}
                         isLoading={isUnlocking}
                       >
                         {isUnlocking ? 'Signing Transaction...' : 'Sign & Decrypt Record'}
                       </Button>
                       <div className="mt-4 flex items-center justify-center gap-2 text-[10px] text-slate-400 font-mono">
                          <span>GAS: 21000 GWEI</span>
                          <span>•</span>
                          <span>NETWORK: MAINNET</span>
                       </div>
                    </div>
                 </div>
               )}
            </div>
          </div>
        ) : (
          <div className="h-full flex flex-col items-center justify-center text-slate-400 bg-slate-50/50 rounded-xl border border-dashed border-slate-300">
            <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center mb-4 shadow-sm border border-slate-100">
              <Activity className="w-8 h-8 text-slate-300" />
            </div>
            <p className="text-base font-medium text-slate-500">Select a patient to begin consultation</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default NurseView;
