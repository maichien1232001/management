export interface Student {
  id: string;
  name: string;
  email: string;
  phone: string;
  dob: string;      // Format: YYYY-MM-DD
  gender: 'male' | 'female' | 'other';
  address: string;
  createdAt: string;
}

export interface Course {
  id: string;
  code: string;       // Unique course code, e.g. REACT-101
  name: string;
  capacity: number;   // Maximum number of students
  status: 'open' | 'closed';
  description: string;
  createdAt: string;
}

export interface Registration {
  id: string;
  studentId: string;
  courseId: string;
  registeredAt: string;
}

export interface RegistrationDetail extends Registration {
  studentName: string;
  studentEmail: string;
  studentPhone: string;
  courseCode: string;
  courseName: string;
}

export interface SystemMetrics {
  totalStudents: number;
  totalOpenCourses: number;
  totalRegistrations: number;
  occupancyRate: number; // In percentage (0-100)
}
