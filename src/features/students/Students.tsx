import React, { useState } from 'react';
import { Card, Input, Button, Typography, message } from 'antd';
import { UserAddOutlined, SearchOutlined } from '@ant-design/icons';
import { useStudents } from '../../hooks/useStudents';
import { useAppStore } from '../../store/useAppStore';
import { Student } from '../../commons/types';
import { StudentTable } from './components/StudentTable';
import { StudentFormModal } from './components/StudentFormModal';
import { StudentDetailsModal } from './components/StudentDetailsModal';

const { Title, Text } = Typography;

export const Students: React.FC = () => {
  const {
    students,
    filteredStudents,
    searchQuery,
    setSearchQuery,
    addStudent,
    updateStudent,
    deleteStudent,
  } = useStudents();

  const { registrations, courses } = useAppStore();

  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingStudent, setEditingStudent] = useState<Student | null>(null);

  const [isDetailsOpen, setIsDetailsOpen] = useState(false);
  const [selectedStudent, setSelectedStudent] = useState<Student | null>(null);

  // Mở modal tạo mới học viên
  const handleOpenCreate = () => {
    setEditingStudent(null);
    setIsFormOpen(true);
  };

  // Mở modal chỉnh sửa học viên
  const handleOpenEdit = (student: Student) => {
    setEditingStudent(student);
    setIsFormOpen(true);
  };

  // Xem chi tiết học viên
  const handleOpenDetails = (student: Student) => {
    setSelectedStudent(student);
    setIsDetailsOpen(true);
  };

  // Xử lý gửi biểu mẫu (Add/Update)
  const handleFormSubmit = (formattedValues: Omit<Student, 'id' | 'createdAt'>) => {
    if (editingStudent) {
      updateStudent(editingStudent.id, formattedValues);
      message.success('Cập nhật hồ sơ học viên thành công.');
    } else {
      addStudent(formattedValues);
      message.success('Thêm học viên mới thành công.');
    }
    setIsFormOpen(false);
  };

  // Xử lý xóa học viên
  const handleDelete = (id: string) => {
    deleteStudent(id);
    message.success('Đã xóa hồ sơ học viên và rút học viên khỏi tất cả lớp đăng ký.');
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
      {/* Thanh tiêu đề & Nút thêm mới */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div>
          <Title level={3} style={{ margin: 0 }}>Hồ sơ học viên</Title>
          <Text type="secondary">Quản lý lý lịch trích ngang, thông tin liên lạc và đăng ký lớp học viên.</Text>
        </div>
        <Button
          type="primary"
          icon={<UserAddOutlined />}
          onClick={handleOpenCreate}
          size="large"
          style={{
            background: 'linear-gradient(135deg, #6366f1 0%, #4f46e5 100%)',
            border: 'none',
            boxShadow: '0 4px 12px rgba(99, 102, 241, 0.35)',
            borderRadius: 8
          }}
        >
          Thêm Học Viên Mới
        </Button>
      </div>

      {/* Bảng dữ liệu & Khung tìm kiếm */}
      <Card bordered={false} style={{ borderRadius: 12 }}>
        <div style={{ marginBottom: 20 }}>
          <Input
            placeholder="Tìm kiếm học viên theo Họ tên, Số điện thoại, Email..."
            prefix={<SearchOutlined style={{ color: '#94a3b8' }} />}
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            size="large"
            allowClear
            style={{ maxWidth: 500, borderRadius: 8 }}
          />
        </div>

        <StudentTable
          dataSource={filteredStudents}
          onEdit={handleOpenEdit}
          onDelete={handleDelete}
          onViewDetails={handleOpenDetails}
        />
      </Card>

      {/* Modal Biểu mẫu Thêm/Sửa */}
      <StudentFormModal
        open={isFormOpen}
        editingStudent={editingStudent}
        onCancel={() => setIsFormOpen(false)}
        onSubmit={handleFormSubmit}
        rawStudents={students}
      />

      {/* Modal Xem chi tiết */}
      <StudentDetailsModal
        open={isDetailsOpen}
        student={selectedStudent}
        onCancel={() => setIsDetailsOpen(false)}
        registrations={registrations}
        courses={courses}
      />
    </div>
  );
};
