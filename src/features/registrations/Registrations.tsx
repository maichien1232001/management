import React from 'react';
import { Row, Col, Card, Input, Typography, message } from 'antd';
import { SearchOutlined } from '@ant-design/icons';
import { useRegistrations } from '../../hooks/useRegistrations';
import { useAppStore } from '../../store/useAppStore';
import { useCourses } from '../../hooks/useCourses';
import { EnrollmentFormCard } from './components/EnrollmentFormCard';
import { RegistrationsTable } from './components/RegistrationsTable';

const { Title, Text } = Typography;

export const Registrations: React.FC = () => {
  const {
    filteredRegistrations,
    searchQuery,
    setSearchQuery,
    registerStudent,
    cancelRegistration,
  } = useRegistrations();

  const { students } = useAppStore();
  const { courses } = useCourses();

  // Xử lý gửi đăng ký ghi danh, trả về kết quả cho form xử lý hiển thị lỗi tại chỗ
  const handleEnroll = async (values: { studentId: string; courseId: string }) => {
    const result = registerStudent(values.studentId, values.courseId);

    if (result.success) {
      message.success('Đăng ký lớp học cho học viên thành công.');
      return { success: true };
    } else {
      message.error(result.error || 'Đăng ký thất bại do vi phạm quy tắc.');
      return { success: false, error: result.error };
    }
  };

  // Xử lý hủy đăng ký
  const handleUnenroll = (id: string) => {
    cancelRegistration(id);
    message.success('Đã hủy đăng ký lớp học thành công. Số liệu sĩ số đã được giải phóng.');
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
      {/* Tiêu đề */}
      <div>
        <Title level={3} style={{ margin: 0 }}>Ghi danh & Đăng ký Lớp</Title>
        <Text type="secondary">Đăng ký học viên vào các lớp học hiện có và quản lý danh sách đăng ký hoạt động.</Text>
      </div>

      <Row gutter={[24, 24]}>
        {/* Cột trái: Form Đăng ký nhanh */}
        <Col xs={24} lg={8}>
          <EnrollmentFormCard
            students={students}
            courses={courses.filter((c) => c.status === 'open')}
            onEnroll={handleEnroll}
          />
        </Col>

        {/* Cột phải: Bảng danh sách ghi danh & Tìm kiếm */}
        <Col xs={24} lg={16}>
          <Card bordered={false} style={{ borderRadius: 12 }}>
            <div style={{ marginBottom: 20 }}>
              <Input
                placeholder="Tìm kiếm nhanh đăng ký theo Học viên, Số điện thoại hoặc Mã khóa học..."
                prefix={<SearchOutlined style={{ color: '#94a3b8' }} />}
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                size="large"
                allowClear
                style={{ borderRadius: 8 }}
              />
            </div>

            <RegistrationsTable
              dataSource={filteredRegistrations}
              onUnenroll={handleUnenroll}
            />
          </Card>
        </Col>
      </Row>
    </div>
  );
};
