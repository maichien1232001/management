import React, { useState } from 'react';
import { Card, Button, Typography, message } from 'antd';
import { PlusOutlined } from '@ant-design/icons';
import { useCourses, CourseWithDetails } from '../../hooks/useCourses';
import { useAppStore } from '../../store/useAppStore';
import { Course } from '../../commons/types';
import { CourseTable } from './components/CourseTable';
import { CourseFormModal } from './components/CourseFormModal';

const { Title, Text } = Typography;

export const Courses: React.FC = () => {
  const { courses, addCourse, updateCourse, deleteCourse } = useCourses();
  const { courses: rawCourses } = useAppStore(); // Dùng để check unique course code

  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingCourse, setEditingCourse] = useState<CourseWithDetails | null>(null);

  // Mở modal tạo mới khóa học
  const handleOpenCreate = () => {
    setEditingCourse(null);
    setIsFormOpen(true);
  };

  // Mở modal chỉnh sửa khóa học
  const handleOpenEdit = (course: CourseWithDetails) => {
    setEditingCourse(course);
    setIsFormOpen(true);
  };

  // Xử lý gửi biểu mẫu
  const handleFormSubmit = (formattedValues: Omit<Course, 'id' | 'createdAt'>) => {
    if (editingCourse) {
      updateCourse(editingCourse.id, formattedValues);
      message.success('Cập nhật khóa học thành công.');
    } else {
      addCourse(formattedValues);
      message.success('Thêm khóa học mới thành công.');
    }
    setIsFormOpen(false);
  };

  // Xử lý xóa khóa học
  const handleDelete = (id: string) => {
    deleteCourse(id);
    message.success('Đã xóa khóa học và hủy các lượt đăng ký liên quan.');
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
      {/* Tiêu đề trang */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div>
          <Title level={3} style={{ margin: 0 }}>Quản lý khóa học</Title>
          <Text type="secondary">Phân loại khóa học đang mở/đã đóng, cấu hình giới hạn sĩ số và giám sát tỷ lệ lấp đầy lớp.</Text>
        </div>
        <Button
          type="primary"
          icon={<PlusOutlined />}
          onClick={handleOpenCreate}
          size="large"
          style={{
            background: 'linear-gradient(135deg, #10b981 0%, #059669 100%)',
            border: 'none',
            boxShadow: '0 4px 12px rgba(16, 185, 129, 0.35)',
            borderRadius: 8
          }}
        >
          Tạo Khóa Học Mới
        </Button>
      </div>

      {/* Bảng hiển thị danh sách */}
      <Card bordered={false} style={{ borderRadius: 12 }}>
        <CourseTable
          dataSource={courses}
          onEdit={handleOpenEdit}
          onDelete={handleDelete}
        />
      </Card>

      {/* Modal Biểu mẫu Thêm/Sửa */}
      <CourseFormModal
        open={isFormOpen}
        editingCourse={editingCourse}
        onCancel={() => setIsFormOpen(false)}
        onSubmit={handleFormSubmit}
        rawCourses={rawCourses}
      />
    </div>
  );
};
