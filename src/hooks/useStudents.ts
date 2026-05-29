import { useMemo, useState } from 'react';
import { useAppStore } from '../store/useAppStore';

export const useStudents = () => {
  const { students, addStudent, updateStudent, deleteStudent } = useAppStore();
  const [searchQuery, setSearchQuery] = useState('');

  // Lọc tức thì học viên theo họ tên, email hoặc số điện thoại
  const filteredStudents = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    if (!query) return students;
    
    return students.filter((student) => {
      return (
        student.name.toLowerCase().includes(query) ||
        student.email.toLowerCase().includes(query) ||
        student.phone.includes(query)
      );
    });
  }, [students, searchQuery]);

  return {
    students,
    filteredStudents,
    searchQuery,
    setSearchQuery,
    addStudent,
    updateStudent,
    deleteStudent,
  };
};
