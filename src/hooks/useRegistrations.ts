import { useMemo, useState } from 'react';
import { useAppStore } from '../store/useAppStore';
import { RegistrationDetail } from '../commons/types';

export const useRegistrations = () => {
  const { registrations, students, courses, registerStudent, cancelRegistration } = useAppStore();
  const [searchQuery, setSearchQuery] = useState('');

  // Ánh xạ chi tiết Tên học viên, Tên lớp học vào danh sách Đăng ký để hiển thị Table
  const registrationDetails = useMemo<RegistrationDetail[]>(() => {
    return registrations.map((reg) => {
      const student = students.find((s) => s.id === reg.studentId);
      const course = courses.find((c) => c.id === reg.courseId);

      return {
        ...reg,
        studentName: student?.name || 'Học viên đã bị xóa',
        studentEmail: student?.email || 'N/A',
        studentPhone: student?.phone || 'N/A',
        courseCode: course?.code || 'CRS-N/A',
        courseName: course?.name || 'Khóa học đã bị xóa',
      };
    });
  }, [registrations, students, courses]);

  // Bộ lọc tìm kiếm tức thì trên màn hình Đăng ký
  const filteredRegistrations = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    if (!query) return registrationDetails;

    return registrationDetails.filter((item) => {
      return (
        item.studentName.toLowerCase().includes(query) ||
        item.studentPhone.includes(query) ||
        item.courseCode.toLowerCase().includes(query) ||
        item.courseName.toLowerCase().includes(query)
      );
    });
  }, [registrationDetails, searchQuery]);

  return {
    registrations: registrationDetails,
    filteredRegistrations,
    searchQuery,
    setSearchQuery,
    registerStudent,
    cancelRegistration,
  };
};
