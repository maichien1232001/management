import { useMemo } from 'react';
import { useAppStore } from '../store/useAppStore';
import { Course } from '../commons/types';

export interface CourseWithDetails extends Course {
  enrolledCount: number;
  spotsLeft: number;
  isFull: boolean;
  occupancyRate: number;
}

export const useCourses = () => {
  const { courses, registrations, addCourse, updateCourse, deleteCourse } = useAppStore();

  // Tính toán thông tin nâng cao cho từng khóa học (sĩ số thực tế, số chỗ còn trống, trạng thái đầy)
  const coursesWithDetails = useMemo<CourseWithDetails[]>(() => {
    return courses.map((course) => {
      const enrolledCount = registrations.filter((r) => r.courseId === course.id).length;
      const spotsLeft = Math.max(0, course.capacity - enrolledCount);
      const isFull = enrolledCount >= course.capacity;
      const occupancyRate = course.capacity > 0 ? (enrolledCount / course.capacity) * 100 : 0;

      return {
        ...course,
        enrolledCount,
        spotsLeft,
        isFull,
        occupancyRate: Math.round(occupancyRate * 10) / 10,
      };
    });
  }, [courses, registrations]);

  // Khóa học đang mở và còn chỗ trống (phục vụ biểu mẫu đăng ký nhanh)
  const availableCourses = useMemo(() => {
    return coursesWithDetails.filter((c) => c.status === 'open' && !c.isFull);
  }, [coursesWithDetails]);

  return {
    courses: coursesWithDetails,
    availableCourses,
    addCourse,
    updateCourse,
    deleteCourse,
  };
};
