// Mock data for College ERP Portal

export const mockMetrics = {
  totalStudents: 2847,
  feesCollectedToday: 145000,
  hostelOccupancyRate: 78,
  examsThisMonth: 12,
  pendingNotifications: 8,
  outstandingFees: 325000
};

export const mockChartData = {
  monthlyFeeCollection: [
    { month: 'Jan', amount: 850000 },
    { month: 'Feb', amount: 920000 },
    { month: 'Mar', amount: 780000 },
    { month: 'Apr', amount: 1200000 },
    { month: 'May', amount: 950000 },
    { month: 'Jun', amount: 1100000 },
    { month: 'Jul', amount: 1350000 },
    { month: 'Aug', amount: 1180000 },
    { month: 'Sep', amount: 1050000 },
    { month: 'Oct', amount: 980000 },
    { month: 'Nov', amount: 890000 },
    { month: 'Dec', amount: 1250000 }
  ],
  
  hostelOccupancy: [
    { block: 'Block A', occupied: 85, available: 15, maintenance: 5 },
    { block: 'Block B', occupied: 92, available: 8, maintenance: 3 },
    { block: 'Block C', occupied: 78, available: 18, maintenance: 4 },
    { block: 'Block D', occupied: 65, available: 28, maintenance: 7 }
  ],
  
  examResults: [
    { month: 'Jan', passRate: 85, failRate: 15 },
    { month: 'Feb', passRate: 88, failRate: 12 },
    { month: 'Mar', passRate: 82, failRate: 18 },
    { month: 'Apr', passRate: 91, failRate: 9 },
    { month: 'May', passRate: 87, failRate: 13 },
    { month: 'Jun', passRate: 89, failRate: 11 }
  ]
};

export const mockRecentAdmissions = [
  { id: 1, name: 'Arjun Sharma', course: 'B.Tech CSE', admissionDate: '2024-01-15', contact: '+91 9876543210' },
  { id: 2, name: 'Priya Patel', course: 'B.Com', admissionDate: '2024-01-14', contact: '+91 9876543211' },
  { id: 3, name: 'Rohit Kumar', course: 'BBA', admissionDate: '2024-01-13', contact: '+91 9876543212' },
  { id: 4, name: 'Sneha Singh', course: 'B.Sc Physics', admissionDate: '2024-01-12', contact: '+91 9876543213' },
  { id: 5, name: 'Vikram Joshi', course: 'B.Tech ECE', admissionDate: '2024-01-11', contact: '+91 9876543214' }
];

export const mockFeeTransactions = [
  { id: 1, studentName: 'Arjun Sharma', amount: 25000, date: '2024-01-15', mode: 'UPI' },
  { id: 2, studentName: 'Priya Patel', amount: 18000, date: '2024-01-14', mode: 'Bank Transfer' },
  { id: 3, studentName: 'Rohit Kumar', amount: 22000, date: '2024-01-13', mode: 'Card' },
  { id: 4, studentName: 'Sneha Singh', amount: 20000, date: '2024-01-12', mode: 'Cash' },
  { id: 5, studentName: 'Vikram Joshi', amount: 28000, date: '2024-01-11', mode: 'UPI' }
];

export const mockHostelRooms = [
  { roomNo: 'A101', status: 'occupied', studentName: 'Arjun Sharma', block: 'A' },
  { roomNo: 'A102', status: 'available', studentName: null, block: 'A' },
  { roomNo: 'A103', status: 'maintenance', studentName: null, block: 'A' },
  { roomNo: 'A104', status: 'occupied', studentName: 'Rohit Kumar', block: 'A' },
  { roomNo: 'B201', status: 'occupied', studentName: 'Priya Patel', block: 'B' },
  { roomNo: 'B202', status: 'available', studentName: null, block: 'B' },
  { roomNo: 'B203', status: 'reserved', studentName: 'Pending Allocation', block: 'B' }
];

export const mockStudents = [
  { id: 1, name: 'Arjun Sharma', rollNo: 'CS2024001', course: 'B.Tech CSE', feeStatus: 'Paid', dueAmount: 0 },
  { id: 2, name: 'Priya Patel', rollNo: 'CM2024002', course: 'B.Com', feeStatus: 'Partial', dueAmount: 5000 },
  { id: 3, name: 'Rohit Kumar', rollNo: 'BA2024003', course: 'BBA', feeStatus: 'Pending', dueAmount: 25000 },
  { id: 4, name: 'Sneha Singh', rollNo: 'PH2024004', course: 'B.Sc Physics', feeStatus: 'Paid', dueAmount: 0 },
  { id: 5, name: 'Vikram Joshi', rollNo: 'EC2024005', course: 'B.Tech ECE', feeStatus: 'Partial', dueAmount: 8000 }
];

export const mockExamRecords = [
  { id: 1, studentName: 'Arjun Sharma', course: 'B.Tech CSE', examName: 'Semester 1', rollNo: 'CS2024001', marks: 85, rank: 12, result: 'Pass' },
  { id: 2, studentName: 'Priya Patel', course: 'B.Com', examName: 'Semester 1', rollNo: 'CM2024002', marks: 78, rank: 45, result: 'Pass' },
  { id: 3, studentName: 'Rohit Kumar', course: 'BBA', examName: 'Semester 1', rollNo: 'BA2024003', marks: 42, rank: 156, result: 'Fail' },
  { id: 4, studentName: 'Sneha Singh', course: 'B.Sc Physics', examName: 'Semester 1', rollNo: 'PH2024004', marks: 92, rank: 3, result: 'Pass' },
  { id: 5, studentName: 'Vikram Joshi', course: 'B.Tech ECE', examName: 'Semester 1', rollNo: 'EC2024005', marks: 67, rank: 89, result: 'Pass' }
];

export const mockNotifications = [
  { id: 1, title: 'New Admission Alert', message: 'Arjun Sharma has submitted admission form', type: 'admission', read: false, timestamp: '2024-01-15T10:30:00Z' },
  { id: 2, title: 'Fee Payment Received', message: 'Priya Patel paid ₹18,000 via UPI', type: 'fee', read: false, timestamp: '2024-01-14T14:20:00Z' },
  { id: 3, title: 'Hostel Room Allocated', message: 'Room A104 allocated to Rohit Kumar', type: 'hostel', read: true, timestamp: '2024-01-13T09:15:00Z' },
  { id: 4, title: 'Exam Results Published', message: 'Semester 1 results are now available', type: 'exam', read: false, timestamp: '2024-01-12T16:45:00Z' },
  { id: 5, title: 'Maintenance Request', message: 'Room A103 requires maintenance', type: 'hostel', read: true, timestamp: '2024-01-11T11:30:00Z' }
];

export const paymentModes = ['UPI', 'Bank Transfer', 'Card', 'Cash'];
export const courses = ['B.Tech CSE', 'B.Tech ECE', 'B.Com', 'BBA', 'B.Sc Physics', 'B.Sc Chemistry', 'BA English', 'BA History'];
export const hostelBlocks = ['Block A', 'Block B', 'Block C', 'Block D'];
export const roomStatuses = ['available', 'occupied', 'maintenance', 'reserved'];