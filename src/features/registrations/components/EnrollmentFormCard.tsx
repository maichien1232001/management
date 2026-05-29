import React, { useState } from 'react';
import { Card, Form, Select, Button, Space, Typography, Tag } from 'antd';
import { UserAddOutlined, InfoCircleOutlined } from '@ant-design/icons';
import { Student } from '../../../commons/types';
import { CourseWithDetails } from '../../../hooks/useCourses';

const { Text, Paragraph } = Typography;

interface EnrollmentFormCardProps {
  students: Student[];
  courses: CourseWithDetails[];
  onEnroll: (values: { studentId: string; courseId: string }) => Promise<{ success: boolean; error?: string }>;
}

export const EnrollmentFormCard: React.FC<EnrollmentFormCardProps> = ({
  students,
  courses,
  onEnroll,
}) => {
  const [form] = Form.useForm();
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (values: { studentId: string; courseId: string }) => {
    setLoading(true);

    const result = await onEnroll(values);

    setLoading(false);
    if (result.success) {
      form.resetFields();
    }
  };

  return (
    <Card
      title={
        <Space>
          <UserAddOutlined style={{ color: '#6366f1' }} />
          <span>Đăng ký khóa học mới</span>
        </Space>
      }
      bordered={false}
      style={{ borderRadius: 12, position: 'sticky', top: 24 }}
    >
      <Form
        form={form}
        layout="vertical"
        onFinish={handleSubmit}
      >

        <Form.Item
          name="studentId"
          label="Chọn Học viên tiếp nhận"
          rules={[{ required: true, message: 'Vui lòng chọn học viên' }]}
        >
          <Select
            showSearch
            placeholder="Gõ tên hoặc số điện thoại học viên..."
            optionFilterProp="filterText"
            style={{ width: '100%' }}
          >
            {students.map((student) => (
              <Select.Option
                key={student.id}
                value={student.id}
                filterText={`${student.name.toLowerCase()} ${student.phone}`}
              >
                <div style={{ display: 'flex', flexDirection: 'column' }}>
                  <Text strong style={{ fontSize: 13 }}>{student.name}</Text>
                  <Text type="secondary" style={{ fontSize: 11 }}>SĐT: {student.phone} | Mã: {student.id}</Text>
                </div>
              </Select.Option>
            ))}
          </Select>
        </Form.Item>

        <Form.Item
          name="courseId"
          label="Chọn Khóa học đăng ký"
          rules={[{ required: true, message: 'Vui lòng chọn khóa học' }]}
        >
          <Select
            showSearch
            placeholder="Chọn khóa học đang mở..."
            optionFilterProp="filterText"
            style={{ width: '100%' }}
          >
            {courses.map((course) => (
              <Select.Option
                key={course.id}
                value={course.id}
                filterText={`${course.code.toLowerCase()} ${course.name.toLowerCase()}`}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <div style={{ display: 'flex', flexDirection: 'column' }}>
                    <Text strong style={{ fontSize: 13 }}>{course.name}</Text>
                    <Text type="secondary" style={{ fontSize: 11 }}>
                      Mã: {course.code} | Sĩ số: {course.enrolledCount}/{course.capacity}
                    </Text>
                  </div>
                  <div>
                    {course.status === 'closed' ? (
                      <Tag color="default">Đóng</Tag>
                    ) : course.isFull ? (
                      <Tag color="volcano">Đầy chỗ</Tag>
                    ) : (
                      <Tag color="success">Mở</Tag>
                    )}
                  </div>
                </div>
              </Select.Option>
            ))}
          </Select>
        </Form.Item>

        <Form.Item style={{ marginBottom: 0 }}>
          <Button
            type="primary"
            htmlType="submit"
            block
            size="large"
            loading={loading}
            style={{
              background: 'linear-gradient(135deg, #6366f1 0%, #4f46e5 100%)',
              border: 'none',
              boxShadow: '0 4px 10px rgba(99, 102, 241, 0.25)',
              borderRadius: 8
            }}
          >
            Ghi Danh Ngay
          </Button>
        </Form.Item>
      </Form>

      <div style={{ marginTop: 20, paddingTop: 16, borderTop: '1px dashed #e2e8f0' }}>
        <Space align="start">
          <InfoCircleOutlined style={{ color: '#94a3b8', marginTop: 3 }} />
          <Paragraph type="secondary" style={{ fontSize: 12, margin: 0 }}>
            Hệ thống tự động thực hiện xác thực kép: Ngăn chặn ghi danh trùng lặp, chặn ghi danh vào lớp đã đóng tuyển sinh, hoặc khi lớp đã đạt tối đa sĩ số cho phép.
          </Paragraph>
        </Space>
      </div>
    </Card>
  );
};
