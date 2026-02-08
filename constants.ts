import { Student, AccessLog } from './types';

export const MOCK_STUDENTS: Student[] = [
  {
    id: 's1',
    name: 'Alice Johnson',
    age: 20,
    major: 'Computer Science',
    studentIdNumber: '2022-CS-089',
    photo: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?ixlib=rb-1.2.1&auto=format&fit=crop&w=256&q=80',
    record: {
      diagnosis: 'Chronic Migraine',
      prescription: 'Sumatriptan 50mg',
      notes: 'Patient reports increased frequency during exam periods. Recommended sleep hygiene improvement and reduced screen time.',
      lastVisit: '2024-05-12',
      bloodType: 'O+',
      allergies: ['Penicillin', 'Peanuts'],
    },
  },
  {
    id: 's2',
    name: 'Marcus Chen',
    age: 22,
    major: 'Mechanical Engineering',
    studentIdNumber: '2021-ME-104',
    photo: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-1.2.1&auto=format&fit=crop&w=256&q=80',
    record: {
      diagnosis: 'Sports Injury (ACL Sprain)',
      prescription: 'Ibuprofen 400mg, Physiotherapy',
      notes: 'Injury sustained during varsity basketball. Swelling has subsided. Follow-up MRI scheduled for next week.',
      lastVisit: '2024-05-20',
      bloodType: 'A-',
      allergies: ['None'],
    },
  },
  {
    id: 's3',
    name: 'Sarah Williams',
    age: 19,
    major: 'Biology',
    studentIdNumber: '2023-BIO-042',
    photo: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?ixlib=rb-1.2.1&auto=format&fit=crop&w=256&q=80',
    record: {
      diagnosis: 'Seasonal Allergic Rhinitis',
      prescription: 'Cetirizine 10mg',
      notes: 'Symptoms exacerbated by pollen. Advised to stay indoors on high count days. EpiPen refreshed.',
      lastVisit: '2024-04-10',
      bloodType: 'B+',
      allergies: ['Pollen', 'Dust Mites', 'Bee Stings'],
    },
  },
  {
    id: 's4',
    name: 'Michael Chang',
    age: 21,
    major: 'Architecture',
    studentIdNumber: '2022-ARC-112',
    photo: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?ixlib=rb-1.2.1&auto=format&fit=crop&w=256&q=80',
    record: {
      diagnosis: 'Type 1 Diabetes',
      prescription: 'Insulin Glargine, Metformin',
      notes: 'Blood sugar levels stable. Checking pump functionality. Student is managing carb intake well.',
      lastVisit: '2024-06-01',
      bloodType: 'AB+',
      allergies: ['Sulfa Drugs'],
    },
  },
  {
    id: 's5',
    name: 'Jessica Lee',
    age: 20,
    major: 'Psychology',
    studentIdNumber: '2023-PSY-008',
    photo: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?ixlib=rb-1.2.1&auto=format&fit=crop&w=256&q=80',
    record: {
      diagnosis: 'Generalized Anxiety Disorder',
      prescription: 'Escitalopram 10mg',
      notes: 'Regular therapy sessions attending. Reports better sleep patterns. Monitoring for side effects.',
      lastVisit: '2024-05-28',
      bloodType: 'O-',
      allergies: ['Latex'],
    },
  },
  {
    id: 's6',
    name: 'David Okafor',
    age: 23,
    major: 'Political Science',
    studentIdNumber: '2021-POL-156',
    photo: 'https://images.unsplash.com/photo-1531384441138-2736e62e0919?ixlib=rb-1.2.1&auto=format&fit=crop&w=256&q=80',
    record: {
      diagnosis: 'Celiac Disease',
      prescription: 'Gluten-Free Diet Plan',
      notes: 'Reported stomach pain after dining hall meal. Referred to nutritionist. Bloodwork normal.',
      lastVisit: '2024-06-05',
      bloodType: 'A+',
      allergies: ['Gluten', 'Shellfish'],
    },
  },
  {
    id: 's7',
    name: 'Emma Rostova',
    age: 19,
    major: 'Fine Arts',
    studentIdNumber: '2023-ART-003',
    photo: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?ixlib=rb-1.2.1&auto=format&fit=crop&w=256&q=80',
    record: {
      diagnosis: 'Mild Epilepsy',
      prescription: 'Lamotrigine 100mg',
      notes: 'Seizure free for 6 months. Driving restrictions discussed. Neurologist follow-up in August.',
      lastVisit: '2024-05-15',
      bloodType: 'B-',
      allergies: ['None'],
    },
  }
];

export const INITIAL_LOGS: AccessLog[] = [
  {
    id: 'log-1',
    timestamp: Date.now() - 1000 * 60 * 60 * 24 * 5, // 5 days ago
    staffName: 'Dr. Emily Strange',
    studentId: 's1',
    action: 'VIEW_RECORD',
    txHash: '0x3a1b...9c2d',
    blockNumber: 5818,
  },
  {
    id: 'log-2',
    timestamp: Date.now() - 1000 * 60 * 60 * 48, // 2 days ago
    staffName: 'System Auto-Audit',
    studentId: 's1',
    action: 'UPDATE_RECORD',
    txHash: '0x7c9a...2d1f',
    blockNumber: 5819,
  },
  {
    id: 'log-3',
    timestamp: Date.now() - 1000 * 60 * 60 * 5, // 5 hours ago
    staffName: 'Nurse Joy',
    studentId: 's2',
    action: 'UPDATE_RECORD',
    txHash: '0x8f2e...1b4a',
    blockNumber: 5820,
  },
  {
    id: 'log-4',
    timestamp: Date.now() - 1000 * 60 * 60 * 1, // 1 hour ago
    staffName: 'Dr. House',
    studentId: 's3',
    action: 'EMERGENCY_ACCESS',
    txHash: '0x9a2b...4c5d',
    blockNumber: 5821,
  },
];

export const NURSE_NAME = "Nurse Ratched"; 
export const DEMO_STUDENT_ID = 's1'; 
