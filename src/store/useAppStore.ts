import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { Student, Course, Registration } from '../commons/types';

interface AppState {
  students: Student[];
  courses: Course[];
  registrations: Registration[];
  
  // Tác vụ Học viên (Student Actions)
  addStudent: (student: Omit<Student, 'id' | 'createdAt'>) => void;
  updateStudent: (id: string, updated: Partial<Student>) => void;
  deleteStudent: (id: string) => void;
  
  // Tác vụ Khóa học (Course Actions)
  addCourse: (course: Omit<Course, 'id' | 'createdAt'>) => void;
  updateCourse: (id: string, updated: Partial<Course>) => void;
  deleteCourse: (id: string) => void;
  
  // Tác vụ Đăng ký (Registration Actions)
  registerStudent: (studentId: string, courseId: string) => { success: boolean; error?: string };
  cancelRegistration: (registrationId: string) => void;
  
  // Reset dữ liệu về ban đầu (Seed Data reset)
  resetToDefault: () => void;
}

// Dữ liệu mẫu (Seed Data) ban đầu
const initialStudents: Student[] = [
  {
    id: 'STU-1001',
    name: 'Nguyễn Văn Nam',
    email: 'nam.nguyen@gmail.com',
    phone: '0912345678',
    dob: '2000-05-15',
    gender: 'male',
    address: 'Hai Bà Trưng, Hà Nội',
    createdAt: new Date('2026-05-10T08:30:00Z').toISOString(),
  },
  {
    id: 'STU-1002',
    name: 'Trần Thị Thu Thảo',
    email: 'thao.tran@yahoo.com',
    phone: '0987654321',
    dob: '2002-10-22',
    gender: 'female',
    address: 'Quận 3, TP. Hồ Chí Minh',
    createdAt: new Date('2026-05-12T09:15:00Z').toISOString(),
  },
  {
    id: 'STU-1003',
    name: 'Lê Hoàng Phong',
    email: 'phong.le@outlook.com',
    phone: '0905123456',
    dob: '1998-01-08',
    gender: 'male',
    address: 'Hải Châu, Đà Nẵng',
    createdAt: new Date('2026-05-15T14:20:00Z').toISOString(),
  },
  {
    id: 'STU-1004',
    name: 'Phạm Minh Châu',
    email: 'chau.pham@gmail.com',
    phone: '0345678901',
    dob: '2005-08-30',
    gender: 'female',
    address: 'Ninh Kiều, Cần Thơ',
    createdAt: new Date('2026-05-18T10:05:00Z').toISOString(),
  },
  {
    id: 'STU-1005',
    name: 'Vũ Phương Linh',
    email: 'linh.vu@gmail.com',
    phone: '0867890123',
    dob: '1999-12-12',
    gender: 'female',
    address: 'Hồng Bàng, Hải Phòng',
    createdAt: new Date('2026-05-20T16:45:00Z').toISOString(),
  }
];

const initialCourses: Course[] = [
  {
    id: 'CRS-2001',
    code: 'REACT-101',
    name: 'Lập trình ReactJS & TypeScript',
    capacity: 5,
    status: 'open',
    description: 'Trang bị kiến thức nâng cao về React, Hook, State Management và tối ưu hiệu năng ứng dụng.',
    createdAt: new Date('2026-05-01T08:00:00Z').toISOString(),
  },
  {
    id: 'CRS-2002',
    code: 'NODE-201',
    name: 'Thiết kế RESTful API với NodeJS',
    capacity: 15,
    status: 'open',
    description: 'Xây dựng dịch vụ backend hiệu năng cao, kết nối CSDL, thiết kế middleware và bảo mật API.',
    createdAt: new Date('2026-05-02T09:00:00Z').toISOString(),
  },
  {
    id: 'CRS-2003',
    code: 'NEXT-301',
    name: 'Chuyên đề Next.js App Router',
    capacity: 10,
    status: 'open',
    description: 'Học cách sử dụng Server Components, Server Actions, tối ưu SEO vượt trội và SSR.',
    createdAt: new Date('2026-05-03T10:00:00Z').toISOString(),
  },
  {
    id: 'CRS-2004',
    code: 'UXUI-102',
    name: 'Thiết kế Giao diện Figma UI/UX',
    capacity: 2,
    status: 'closed',
    description: 'Phương pháp tư duy thiết kế, xây dựng wireframe và thiết kế UI/UX thực chiến trên Figma.',
    createdAt: new Date('2026-05-04T11:00:00Z').toISOString(),
  }
];

const initialRegistrations: Registration[] = [
  {
    id: 'REG-3001',
    studentId: 'STU-1001',
    courseId: 'CRS-2001',
    registeredAt: new Date('2026-05-21T09:00:00Z').toISOString(),
  },
  {
    id: 'REG-3002',
    studentId: 'STU-1002',
    courseId: 'CRS-2001',
    registeredAt: new Date('2026-05-22T10:15:00Z').toISOString(),
  },
  {
    id: 'REG-3003',
    studentId: 'STU-1003',
    courseId: 'CRS-2001',
    registeredAt: new Date('2026-05-22T14:30:00Z').toISOString(),
  },
  {
    id: 'REG-3004',
    studentId: 'STU-1001',
    courseId: 'CRS-2002',
    registeredAt: new Date('2026-05-23T08:45:00Z').toISOString(),
  },
  {
    id: 'REG-3005',
    studentId: 'STU-1003',
    courseId: 'CRS-2002',
    registeredAt: new Date('2026-05-24T11:00:00Z').toISOString(),
  },
  {
    id: 'REG-3006',
    studentId: 'STU-1004',
    courseId: 'CRS-2003',
    registeredAt: new Date('2026-05-25T15:20:00Z').toISOString(),
  }
];

export const useAppStore = create<AppState>()(
  persist(
    (set, get) => ({
      students: initialStudents,
      courses: initialCourses,
      registrations: initialRegistrations,
      
      // Tác vụ Học viên
      addStudent: (studentData) => set((state) => {
        const newStudent: Student = {
          ...studentData,
          id: `STU-${Date.now()}`,
          createdAt: new Date().toISOString(),
        };
        return { students: [newStudent, ...state.students] };
      }),
      
      updateStudent: (id, updatedFields) => set((state) => ({
        students: state.students.map((s) => s.id === id ? { ...s, ...updatedFields } : s)
      })),
      
      deleteStudent: (id) => set((state) => {
        // Cascade delete: Xóa học viên và đồng thời xóa các đăng ký liên quan
        const remainingStudents = state.students.filter((s) => s.id !== id);
        const remainingRegistrations = state.registrations.filter((r) => r.studentId !== id);
        return {
          students: remainingStudents,
          registrations: remainingRegistrations,
        };
      }),
      
      // Tác vụ Khóa học
      addCourse: (courseData) => set((state) => {
        const newCourse: Course = {
          ...courseData,
          id: `CRS-${Date.now()}`,
          createdAt: new Date().toISOString(),
        };
        return { courses: [newCourse, ...state.courses] };
      }),
      
      updateCourse: (id, updatedFields) => set((state) => ({
        courses: state.courses.map((c) => c.id === id ? { ...c, ...updatedFields } : c)
      })),
      
      deleteCourse: (id) => set((state) => {
        // Cascade delete: Xóa khóa học và đồng thời xóa các đăng ký liên quan
        const remainingCourses = state.courses.filter((c) => c.id !== id);
        const remainingRegistrations = state.registrations.filter((r) => r.courseId !== id);
        return {
          courses: remainingCourses,
          registrations: remainingRegistrations,
        };
      }),
      
      // Tác vụ Đăng ký với validate chặt chẽ ở mức Store
      registerStudent: (studentId, courseId) => {
        const { students, courses, registrations } = get();
        
        // 1. Kiểm tra tồn tại học viên và khóa học
        const studentExists = students.some((s) => s.id === studentId);
        const course = courses.find((c) => c.id === courseId);
        
        if (!studentExists) {
          return { success: false, error: 'Học viên không tồn tại trong hệ thống' };
        }
        if (!course) {
          return { success: false, error: 'Khóa học không tồn tại trong hệ thống' };
        }
        
        // 2. Nghiệp vụ: Khóa học đã đóng
        if (course.status === 'closed') {
          return { success: false, error: `Khóa học [${course.code}] đã đóng tuyển sinh` };
        }
        
        // 3. Nghiệp vụ: Đăng ký trùng
        const isAlreadyRegistered = registrations.some(
          (r) => r.studentId === studentId && r.courseId === courseId
        );
        if (isAlreadyRegistered) {
          return { success: false, error: 'Học viên đã đăng ký khóa học này rồi' };
        }
        
        // 4. Nghiệp vụ: Vượt giới hạn sĩ số (capacity)
        const currentRegisteredCount = registrations.filter((r) => r.courseId === courseId).length;
        if (currentRegisteredCount >= course.capacity) {
          return {
            success: false,
            error: `Khóa học đã đầy chỗ (${currentRegisteredCount}/${course.capacity} học viên). Không thể đăng ký thêm`
          };
        }
        
        // Đăng ký hợp lệ -> thực thi ghi nhận
        const newRegistration: Registration = {
          id: `REG-${Date.now()}`,
          studentId,
          courseId,
          registeredAt: new Date().toISOString(),
        };
        
        set((state) => ({
          registrations: [newRegistration, ...state.registrations],
        }));
        
        return { success: true };
      },
      
      cancelRegistration: (registrationId) => set((state) => ({
        registrations: state.registrations.filter((r) => r.id !== registrationId),
      })),
      
      resetToDefault: () => set({
        students: initialStudents,
        courses: initialCourses,
        registrations: initialRegistrations,
      }),
    }),
    {
      name: 'antigravity-academy-store', // Tên key lưu trong localStorage
    }
  )
);
