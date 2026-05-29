import React from 'react';
import { Modal, Descriptions, Tag, Typography, Button, Space, Card } from 'antd';
import { InfoCircleOutlined } from '@ant-design/icons';
import { Student, Registration, Course } from '../../../commons/types';
import { formatDate } from '../../../utils/helpers';

const { Text } = Typography;

interface StudentDetailsModalProps {
  open: boolean;
  student: Student | null;
  onCancel: () => void;
  registrations: Registration[];
  courses: Course[];
}

export const StudentDetailsModal: React.FC<StudentDetailsModalProps> = ({
  open,
  student,
  onCancel,
  registrations,
  courses,
}) => {
  // Danh sách các khóa học học viên đã đăng ký
  const registeredCourses = React.useMemo(() => {
    if (!student) return [];
    return registrations
      .filter((r) => r.studentId === student.id)
      .map((r) => courses.find((c) => c.id === r.courseId))
      .filter(Boolean) as Course[];
  }, [student, registrations, courses]);

  return (
    <Modal
      title={
        <Space>
          <InfoCircleOutlined style={{ color: '#6366f1' }} />
          <span>Thông tin chi tiết học viên</span>
        </Space>
      }
      open={open}
      onCancel={onCancel}
      footer={[
        <Button key="close" type="primary" onClick={onCancel}>
          Đóng cửa sổ
        </Button>
      ]}
      width={650}
      destroyOnClose
    >
      {student && (
        <div style={{ marginTop: 20, display: 'flex', flexDirection: 'column', gap: 20 }}>
          <Descriptions bordered column={2} size="small">
            <Descriptions.Item label="Mã học viên" span={2}>
              <Tag color="geekblue">{student.id}</Tag>
            </Descriptions.Item>
            <Descriptions.Item label="Họ tên" span={2}>
              <Text strong>{student.name}</Text>
            </Descriptions.Item>
            <Descriptions.Item label="Số điện thoại">
              {student.phone}
            </Descriptions.Item>
            <Descriptions.Item label="Email">
              {student.email}
            </Descriptions.Item>
            <Descriptions.Item label="Ngày sinh">
              {formatDate(student.dob)}
            </Descriptions.Item>
            <Descriptions.Item label="Giới tính">
              {student.gender === 'male' ? 'Nam' : student.gender === 'female' ? 'Nữ' : 'Khác'}
            </Descriptions.Item>
            <Descriptions.Item label="Địa chỉ" span={2}>
              {student.address}
            </Descriptions.Item>
            <Descriptions.Item label="Ngày tạo hồ sơ" span={2}>
              {formatDate(student.createdAt)}
            </Descriptions.Item>
          </Descriptions>

          <Card title="Khóa học đã đăng ký tham gia" size="small" style={{ borderRadius: 8 }}>
            {registeredCourses.length === 0 ? (
              <Text type="secondary">Học viên này chưa đăng ký khóa học nào.</Text>
            ) : (
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10 }}>
                {registeredCourses.map((c) => (
                  <Tag key={c.id} color="indigo" style={{ padding: '4px 10px', borderRadius: 4 }}>
                    <Text strong style={{ color: '#4f46e5' }}>[{c.code}]</Text> - {c.name}
                  </Tag>
                ))}
              </div>
            )}
          </Card>
        </div>
      )}
    </Modal>
  );
};
