export type Role = 'LANDING' | 'NURSE' | 'STUDENT';

export interface MedicalRecord {
  diagnosis: string;
  prescription: string;
  notes: string;
  lastVisit: string;
  bloodType: string;
  allergies: string[];
}

export interface Student {
  id: string;
  name: string;
  age: number;
  major: string;
  studentIdNumber: string; // e.g., 2024-00123
  photo: string;
  record: MedicalRecord;
}

export interface AccessLog {
  id: string;
  timestamp: number; // Date.now()
  staffName: string;
  studentId: string;
  action: 'VIEW_RECORD' | 'UPDATE_RECORD' | 'EMERGENCY_ACCESS';
  txHash: string;
  blockNumber: number;
}
