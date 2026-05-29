import React, { useEffect } from 'react';
import { Modal, Form, Input, InputNumber, Select, Row, Col } from 'antd';
import { Course } from '../../../commons/types';
import { CourseWithDetails } from '../../../hooks/useCourses';
import { validateCourseCode } from '../../../utils/validators';

interface CourseFormModalProps {
  open: boolean;
  editingCourse: CourseWithDetails | null;
  onCancel: () => void;
  onSubmit: (values: Omit<Course, 'id' | 'createdAt'>) => void;
  rawCourses: Course[];
}

export const CourseFormModal: React.FC<CourseFormModalProps> = ({
  open,
  editingCourse,
  onCancel,
  onSubmit,
  rawCourses,
}) => {
  const [form] = Form.useForm();

  useEffect(() => {
    if (open) {
      if (editingCourse) {
        form.setFieldsValue({
          code: editingCourse.code,
          name: editingCourse.name,
          capacity: editingCourse.capacity,
          status: editingCourse.status,
          description: editingCourse.description,
        });
      } else {
        form.resetFields();
      }
    }
  }, [open, editingCourse, form]);

  const handleOk = async () => {
    try {
      const values = await form.validateFields();
      onSubmit({
        code: values.code.trim().toUpperCase(),
        name: values.name.trim(),
        capacity: values.capacity,
        status: values.status,
        description: values.description?.trim() || '',
      });
    } catch (error) {
      console.error('Validation failed:', error);
    }
  };

  return (
    <Modal
      title={editingCourse ? 'Chỉnh sửa Khóa học' : 'Tạo Khóa học Mới'}
      open={open}
      onOk={handleOk}
      onCancel={onCancel}
      okText={editingCourse ? 'Lưu cấu hình' : 'Tạo mới'}
      cancelText="Hủy bỏ"
      width={550}
      destroyOnClose
    >
      <Form
        form={form}
        layout="vertical"
        style={{ marginTop: 20 }}
      >
        <Row gutter={16}>
          <Col span={12}>
            <Form.Item
              name="code"
              label="Mã khóa học"
              rules={[
                { required: true, message: 'Nhập mã khóa học' },
                {
                  validator: (_, value) => {
                    if (!value) return Promise.resolve();
                    const formatted = value.trim().toUpperCase();
                    if (!validateCourseCode(formatted)) {
                      return Promise.reject(new Error('Mã phải gồm 3-15 ký tự, chữ hoa, số hoặc gạch ngang (Ví dụ: REACT-101)'));
                    }
                    
                    // Kiểm tra trùng lặp mã khóa học (loại trừ khóa học đang sửa)
                    const isDuplicate = rawCourses.some(
                      (c) => c.code === formatted && (!editingCourse || c.id !== editingCourse.id)
                    );
                    if (isDuplicate) {
                      return Promise.reject(new Error('Mã khóa học này đã tồn tại trên hệ thống'));
                    }
                    return Promise.resolve();
                  }
                }
              ]}
            >
              <Input placeholder="Ví dụ: NODE-201" style={{ textTransform: 'uppercase' }} disabled={!!editingCourse} />
            </Form.Item>
          </Col>
          <Col span={12}>
            <Form.Item
              name="name"
              label="Tên gọi khóa học"
              rules={[
                { required: true, message: 'Vui lòng nhập tên khóa học' },
                {
                  validator: (_, value) => {
                    if (!value) return Promise.resolve();
                    const trimmed = value.trim();
                    if (trimmed.length < 5 || trimmed.length > 100) {
                      return Promise.reject(new Error('Tên khóa học phải từ 5 đến 100 ký tự'));
                    }
                    return Promise.resolve();
                  }
                }
              ]}
            >
              <Input placeholder="Ví dụ: Lập trình NodeJS nâng cao" />
            </Form.Item>
          </Col>
        </Row>

        <Row gutter={16}>
          <Col span={12}>
            <Form.Item
              name="capacity"
              label="Giới hạn sĩ số tối đa"
              rules={[
                { required: true, message: 'Nhập giới hạn sĩ số' },
                {
                  type: 'number',
                  min: 1,
                  max: 100,
                  message: 'Sĩ số giới hạn tối thiểu phải là 1 và tối đa là 100 học viên để đảm bảo chất lượng lớp học'
                }
              ]}
            >
              <InputNumber style={{ width: '100%' }} placeholder="Số lượng tối đa" min={1} max={100} />
            </Form.Item>
          </Col>
          <Col span={12}>
            <Form.Item
              name="status"
              label="Trạng thái mở tuyển (Tùy chọn)"
              initialValue="open"
            >
              <Select placeholder="Chọn trạng thái">
                <Select.Option value="open">Đang mở tuyển (Open)</Select.Option>
                <Select.Option value="closed">Đóng tuyển sinh (Closed)</Select.Option>
              </Select>
            </Form.Item>
          </Col>
        </Row>

        <Form.Item
          name="description"
          label="Mô tả tóm tắt khóa học (Tùy chọn)"
          rules={[
            {
              validator: (_, value) => {
                if (!value) return Promise.resolve();
                if (value.trim().length < 10) {
                  return Promise.reject(new Error('Vui lòng nhập mô tả chi tiết hơn (tối thiểu 10 ký tự) để học viên nắm rõ nội dung học'));
                }
                return Promise.resolve();
              }
            }
          ]}
        >
          <Input.TextArea placeholder="Thông tin tóm tắt nội dung chương trình học, mục tiêu đầu ra..." rows={4} />
        </Form.Item>
      </Form>
    </Modal>
  );
};
