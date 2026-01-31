// Mock data for Campusorbit Pro

export const mockUsers = [
  {
    id: 'stu-1',
    name: 'Arjun Patel',
    email: 'arjun.patel@campusorbit.edu',
    role: 'student',
    avatar: '👨‍🎓',
    rollNo: 'CSE-2023-001',
    department: 'B.Tech CSE',
  },
  {
    id: 'stu-2',
    name: 'Priya Sharma',
    email: 'priya.sharma@campusorbit.edu',
    role: 'student',
    avatar: '👩‍🎓',
    rollNo: 'ECE-2023-042',
    department: 'B.Tech ECE',
  },
  {
    id: 'teach-1',
    name: 'Prof. Priya Sharma',
    email: 'prof.priya@campusorbit.edu',
    role: 'teacher',
    avatar: '👩‍🏫',
    specialization: 'Data Structures',
    department: 'Computer Science',
  },
  {
    id: 'teach-2',
    name: 'Prof. Amit Kumar',
    email: 'prof.amit@campusorbit.edu',
    role: 'teacher',
    avatar: '👨‍🏫',
    specialization: 'Networks',
    department: 'Computer Science',
  },
]

export const mockFees = [
  { id: 'fee-1', studentId: 'stu-1', amount: 150000, dueDate: '2024-08-15', status: 'paid', paymentMode: 'online' },
  { id: 'fee-2', studentId: 'stu-1', amount: 15000, dueDate: '2024-09-15', status: 'pending', paymentMode: 'offline' },
  { id: 'fee-3', studentId: 'stu-2', amount: 150000, dueDate: '2024-08-15', status: 'overdue', paymentMode: 'offline' },
]

export const mockAttendance = [
  { id: 'att-1', studentId: 'stu-1', date: '2024-11-15', status: 'present' },
  { id: 'att-2', studentId: 'stu-1', date: '2024-11-14', status: 'present' },
  { id: 'att-3', studentId: 'stu-1', date: '2024-11-13', status: 'absent' },
  { id: 'att-4', studentId: 'stu-2', date: '2024-11-15', status: 'present' },
  { id: 'att-5', studentId: 'stu-2', date: '2024-11-14', status: 'absent' },
]

export const mockCourses = [
  {
    id: 'course-1',
    code: 'CSE301',
    name: 'Data Structures & Algorithms',
    instructor: 'Prof. Priya Sharma',
    semester: 'Fall 2024',
    credits: 4,
    students: 45,
    description: 'Comprehensive study of data structures and algorithm design principles',
  },
  {
    id: 'course-2',
    code: 'CSE302',
    name: 'Database Management Systems',
    instructor: 'Prof. Amit Kumar',
    semester: 'Fall 2024',
    credits: 3,
    students: 48,
    description: 'Design and implementation of relational and NoSQL databases',
  },
  {
    id: 'course-3',
    code: 'ECE301',
    name: 'Digital Circuits',
    instructor: 'Prof. Rajesh Kumar',
    semester: 'Fall 2024',
    credits: 4,
    students: 50,
    description: 'Logic gates, Boolean algebra, and digital circuit design',
  },
]

export const mockAssignments = [
  {
    id: 'assign-1',
    courseId: 'course-1',
    title: 'Binary Search Tree Implementation',
    dueDate: '2024-11-22',
    submittedBy: 30,
    totalStudents: 45,
    description: 'Implement a complete binary search tree with insert, delete, and search operations',
  },
  {
    id: 'assign-2',
    courseId: 'course-1',
    title: 'Graph Algorithm Analysis',
    dueDate: '2024-11-29',
    submittedBy: 12,
    totalStudents: 45,
    description: 'Analyze BFS, DFS, and shortest path algorithms',
  },
  {
    id: 'assign-3',
    courseId: 'course-2',
    title: 'SQL Query Optimization',
    dueDate: '2024-11-25',
    submittedBy: 35,
    totalStudents: 48,
    description: 'Optimize complex SQL queries for better performance',
  },
]

export const mockGrades = [
  { id: 'grade-1', studentId: 'stu-1', courseId: 'course-1', midterm: 85, endterm: 88, assignment: 92, grade: 'A' },
  { id: 'grade-2', studentId: 'stu-1', courseId: 'course-2', midterm: 78, endterm: 82, assignment: 85, grade: 'B+' },
  { id: 'grade-3', studentId: 'stu-2', courseId: 'course-1', midterm: 92, endterm: 95, assignment: 96, grade: 'A+' },
]

export const mockStudyMaterials = [
  {
    id: 'material-1',
    courseId: 'course-1',
    title: 'DSA Lecture Notes - Week 1',
    type: 'pdf',
    uploadedDate: '2024-11-01',
    size: '2.4 MB',
    downloads: 145,
  },
  {
    id: 'material-2',
    courseId: 'course-1',
    title: 'Tree Structures Video Tutorial',
    type: 'video',
    uploadedDate: '2024-11-05',
    size: '125 MB',
    downloads: 89,
  },
  {
    id: 'material-3',
    courseId: 'course-2',
    title: 'SQL Fundamentals Presentation',
    type: 'pptx',
    uploadedDate: '2024-11-03',
    size: '8.7 MB',
    downloads: 156,
  },
]

export const mockLeads = [
  {
    id: 'lead-1',
    name: 'Vikram Sharma',
    email: 'vikram.sharma@email.com',
    phone: '+91-9876543200',
    source: 'QR Code',
    status: 'interested',
    createdAt: '2024-11-10',
    followUpDate: '2024-11-17',
  },
  {
    id: 'lead-2',
    name: 'Sneha Verma',
    email: 'sneha.verma@email.com',
    phone: '+91-9876543201',
    source: 'Website',
    status: 'contacted',
    createdAt: '2024-11-12',
    followUpDate: '2024-11-19',
  },
  {
    id: 'lead-3',
    name: 'Rohit Singh',
    email: 'rohit.singh@email.com',
    phone: '+91-9876543202',
    source: 'Campus Tour',
    status: 'interested',
    createdAt: '2024-11-08',
    followUpDate: '2024-11-15',
  },
  {
    id: 'lead-4',
    name: 'Anjali Gupta',
    email: 'anjali.gupta@email.com',
    phone: '+91-9876543203',
    source: 'Social Media',
    status: 'applied',
    createdAt: '2024-11-05',
    followUpDate: '2024-11-18',
  },
]

export const mockCampusNews = [
  {
    id: 'news-1',
    title: 'Annual Tech Summit 2024 Announced',
    content: 'Join us for the biggest tech summit featuring industry leaders and workshops',
    date: '2024-11-15',
    category: 'event',
    author: 'Admin',
  },
  {
    id: 'news-2',
    title: 'Scholarship Results Declared',
    content: 'Merit and need-based scholarship results are now available',
    date: '2024-11-14',
    category: 'announcement',
    author: 'Finance Office',
  },
  {
    id: 'news-3',
    title: 'Campus Renovation Project Update',
    content: 'New library wing and IT labs opening next semester',
    date: '2024-11-13',
    category: 'announcement',
    author: 'Admin',
  },
  {
    id: 'news-4',
    title: 'Placement Drive Schedule',
    content: 'Top companies visiting campus for recruitment - details inside',
    date: '2024-11-12',
    category: 'event',
    author: 'Placement Cell',
  },
]

export const mockTransportGPS = [
  { id: 'bus-1', busNo: 'BUS-001', route: 'North Route', latitude: 28.5355, longitude: 77.391, speed: 45, students: 42 },
  { id: 'bus-2', busNo: 'BUS-002', route: 'South Route', latitude: 28.5345, longitude: 77.392, speed: 38, students: 38 },
  { id: 'bus-3', busNo: 'BUS-003', route: 'East Route', latitude: 28.5365, longitude: 77.393, speed: 52, students: 45 },
]

export const mockInventory = [
  {
    id: 'inv-1',
    name: 'Dell Laptop',
    category: 'Electronics',
    quantity: 25,
    location: 'Lab-A',
    condition: 'Good',
    lastUpdated: '2024-11-10',
  },
  {
    id: 'inv-2',
    name: 'Physics Lab Equipment',
    category: 'Equipment',
    quantity: 15,
    location: 'Lab-B',
    condition: 'Fair',
    lastUpdated: '2024-11-08',
  },
  {
    id: 'inv-3',
    name: 'Chemistry Lab Chemicals',
    category: 'Supplies',
    quantity: 200,
    location: 'Storage-C',
    condition: 'Good',
    lastUpdated: '2024-11-12',
  },
]

export const mockNotifications = [
  { id: 'notif-1', type: 'fee', message: 'Fee payment due on Nov 15', timestamp: new Date(), read: false },
  { id: 'notif-2', type: 'assignment', message: 'New assignment added in DSA course', timestamp: new Date(Date.now() - 3600000), read: false },
  { id: 'notif-3', type: 'news', message: 'Annual Tech Summit 2024 announced', timestamp: new Date(Date.now() - 7200000), read: true },
  { id: 'notif-4', type: 'exam', message: 'Midterm schedule released', timestamp: new Date(Date.now() - 86400000), read: true },
]

export const mockFinancialKPIs = {
  totalCollected: 4250000,
  totalPending: 890000,
  totalOverdue: 420000,
  collectionRate: 78.5,
  onlinePayments: 3200000,
  offlinePayments: 1050000,
  averageFeePerStudent: 150000,
}

export const mockPaymentGateway = [
  { name: 'Razorpay', status: 'active', successRate: 99.2, transactions: 1250 },
  { name: 'PayU', status: 'active', successRate: 98.8, transactions: 980 },
  { name: 'Offline Bank Transfer', status: 'active', successRate: 100, transactions: 320 },
]

export const mockBiometricAttendance = [
  { id: 'bio-1', teacherId: 'teach-1', date: '2024-11-15', checkIn: '09:00', checkOut: '17:30', hoursWorked: 8 },
  { id: 'bio-2', teacherId: 'teach-2', date: '2024-11-15', checkIn: '09:15', checkOut: '17:45', hoursWorked: 8.5 },
]

export const mockPricingPlans = [
  {
    name: 'Base',
    price: 999,
    features: ['Student Information System', 'Basic Fee Management', 'AI ChatGPT Assistant'],
    icon: '🎯',
  },
  {
    name: 'Standard',
    price: 2999,
    features: ['All Base features', 'Custom Report Cards', 'Timetable Substitution Manager', 'Real-time GPS Tracking'],
    icon: '⭐',
    highlighted: true,
  },
  {
    name: 'Premium',
    price: 5999,
    features: ['All Standard features', 'Multi-campus Hub', 'Biometric Integration', 'Website Management', 'API Access'],
    icon: '👑',
  },
]

export const mockMarketplaceIntegrations = [
  { id: 'power-1', name: 'Vedantu', category: 'Academic Content', description: 'Interactive online tuitions and problem solving', icon: '📚' },
  { id: 'power-2', name: 'GrayQuest', category: 'Fee Financing', description: 'EMI options for student fees', icon: '💳' },
  { id: 'power-3', name: 'MetabookXR', category: 'VR Learning', description: 'Immersive VR learning experiences', icon: '🎮' },
  { id: 'power-4', name: 'Jodo Finance', category: 'Fee Financing', description: 'Flexible payment plans for education', icon: '💰' },
]

export const mockChartData = {
  feeCollection: [
    { month: 'Jan', online: 2400, offline: 1200, pending: 800 },
    { month: 'Feb', online: 2800, offline: 1400, pending: 600 },
    { month: 'Mar', online: 3200, offline: 1100, pending: 900 },
    { month: 'Apr', online: 3500, offline: 1500, pending: 500 },
    { month: 'May', online: 4200, offline: 1800, pending: 400 },
    { month: 'Jun', online: 4800, offline: 2000, pending: 300 },
  ],
  studentEnrollment: [
    { month: 'Aug', newStudents: 125, dropouts: 5 },
    { month: 'Sep', newStudents: 45, dropouts: 3 },
    { month: 'Oct', newStudents: 62, dropouts: 2 },
    { month: 'Nov', newStudents: 38, dropouts: 1 },
  ],
  attendanceRate: [
    { week: 'Week 1', rate: 92 },
    { week: 'Week 2', rate: 94 },
    { week: 'Week 3', rate: 89 },
    { week: 'Week 4', rate: 95 },
  ],
}

export const mockSubstitutionRequests = [
  {
    id: 'sub-1',
    date: '2024-11-20',
    time: '10:00 AM',
    course: 'Data Structures',
    originalTeacher: 'Prof. Priya Sharma',
    reason: 'Medical Leave',
    status: 'pending',
    suggestedTeachers: ['Prof. Amit Kumar', 'Prof. Rajesh Kumar'],
  },
  {
    id: 'sub-2',
    date: '2024-11-21',
    time: '2:00 PM',
    course: 'Database Systems',
    originalTeacher: 'Prof. Amit Kumar',
    reason: 'Conference',
    status: 'assigned',
    assignedTeacher: 'Prof. Rajesh Kumar',
  },
]

export const mockStudentProfiles = [
  {
    id: 'prof-1',
    name: 'Arjun Patel',
    rollNo: 'CSE-2023-001',
    email: 'arjun@campusorbit.edu',
    phone: '+91-9876543212',
    department: 'B.Tech CSE',
    joinDate: '2023-08-15',
    cgpa: 8.45,
    attendance: 92,
    feesStatus: 'paid',
    parentName: 'Vikram Patel',
    parentPhone: '+91-9876543220',
  },
]

export const mockTeacherProfiles = [
  {
    id: 'prof-2',
    name: 'Prof. Priya Sharma',
    email: 'priya@campusorbit.edu',
    phone: '+91-9876543211',
    department: 'Computer Science',
    specialization: 'Data Structures & Algorithms',
    joinDate: '2021-06-10',
    qualifications: 'M.Tech (IIT Delhi), B.Tech (NIT Trichy)',
    experience: '8 years',
    courses: 2,
    students: 95,
  },
]
