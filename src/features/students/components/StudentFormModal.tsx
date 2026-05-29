import React, { useEffect } from 'react';
import { Modal, Form, Input, DatePicker, Select, Row, Col } from 'antd';
import dayjs from 'dayjs';
import { Student } from '../../../commons/types';
import {
  validateEmail,
  validatePhone,
  validateAge,
  validateName
} from '../../../utils/validators';

interface StudentFormModalProps {
  open: boolean;
  editingStudent: Student | null;
  onCancel: () => void;
  onSubmit: (values: Omit<Student, 'id' | 'createdAt'>) => void;
  rawStudents: Student[];
}

export const StudentFormModal: React.FC<StudentFormModalProps> = ({
  open,
  editingStudent,
  onCancel,
  onSubmit,
  rawStudents,
}) => {
  const [form] = Form.useForm();

  // Đổ dữ liệu cũ khi chỉnh sửa
  useEffect(() => {
    if (open) {
      if (editingStudent) {
        form.setFieldsValue({
          name: editingStudent.name,
          email: editingStudent.email,
          phone: editingStudent.phone,
          dob: dayjs(editingStudent.dob),
          gender: editingStudent.gender,
          address: editingStudent.address,
        });
      } else {
        form.resetFields();
      }
    }
  }, [open, editingStudent, form]);

  const handleOk = async () => {
    try {
      const values = await form.validateFields();
      onSubmit({
        name: values.name.trim(),
        email: values.email.trim(),
        phone: values.phone.trim(),
        dob: values.dob ? values.dob.format('YYYY-MM-DD') : '',
        gender: values.gender || 'other',
        address: values.address ? values.address.trim() : '',
      });
    } catch (error) {
      console.error('Validation failed:', error);
    }
  };

  return (
    <Modal
      title={editingStudent ? 'Chỉnh sửa Hồ sơ Học viên' : 'Thêm Học viên Mới'}
      open={open}
      onOk={handleOk}
      onCancel={onCancel}
      okText={editingStudent ? 'Lưu thay đổi' : 'Thêm mới'}
      cancelText="Hủy bỏ"
      width={600}
      destroyOnClose
      style={{ top: 60 }}
    >
      <Form
        form={form}
        layout="vertical"
        style={{ marginTop: 20 }}
      >
        <Form.Item
          name="name"
          label="Họ và Tên học viên"
          rules={[
            { required: true, message: 'Vui lòng nhập họ tên học viên' },
            {
              validator: (_, value) => {
                if (!value) return Promise.resolve();
                const trimmed = value.trim();
                if (trimmed.length < 2 || trimmed.length > 50) {
                  return Promise.reject(new Error('Họ tên học viên phải từ 2 đến 50 ký tự'));
                }
                return validateName(value)
                  ? Promise.resolve()
                  : Promise.reject(new Error('Họ tên chỉ được chứa chữ cái tiếng Việt và khoảng trắng'));
              }
            }
          ]}
        >
          <Input placeholder="Ví dụ: Nguyễn Văn A" />
        </Form.Item>

        <Row gutter={16}>
          <Col span={12}>
            <Form.Item
              name="phone"
              label="Số điện thoại"
              rules={[
                { required: true, message: 'Vui lòng nhập số điện thoại' },
                {
                  validator: (_, value) => {
                    if (!value) return Promise.resolve();
                    const formatted = value.trim();
                    if (!validatePhone(formatted)) {
                      return Promise.reject(new Error('SĐT Việt Nam không hợp lệ (10 chữ số, bắt đầu: 03,05,07,08,09)'));
                    }
                    
                    // Ràng buộc nghiệp vụ: Phone phải là duy nhất trên hệ thống
                    const isDuplicate = rawStudents.some(
                      (s) => s.phone === formatted && (!editingStudent || s.id !== editingStudent.id)
                    );
                    if (isDuplicate) {
                      return Promise.reject(new Error('Số điện thoại này đã được đăng ký bởi học viên khác'));
                    }
                    return Promise.resolve();
                  }
                }
              ]}
            >
              <Input placeholder="Ví dụ: 0912345678" />
            </Form.Item>
          </Col>
          <Col span={12}>
            <Form.Item
              name="email"
              label="Địa chỉ Email"
              rules={[
                { required: true, message: 'Vui lòng nhập email học viên' },
                {
                  validator: (_, value) => {
                    if (!value) return Promise.resolve();
                    const formatted = value.trim().toLowerCase();
                    if (!validateEmail(formatted)) {
                      return Promise.reject(new Error('Định dạng email không hợp lệ'));
                    }

                    // Ràng buộc nghiệp vụ: Email phải là duy nhất trên hệ thống
                    const isDuplicate = rawStudents.some(
                      (s) => s.email.toLowerCase() === formatted && (!editingStudent || s.id !== editingStudent.id)
                    );
                    if (isDuplicate) {
                      return Promise.reject(new Error('Địa chỉ email này đã được đăng ký bởi học viên khác'));
                    }
                    return Promise.resolve();
                  }
                }
              ]}
            >
              <Input placeholder="Ví dụ: hocvien@gmail.com" />
            </Form.Item>
          </Col>
        </Row>

        <Row gutter={16}>
          <Col span={12}>
            <Form.Item
              name="dob"
              label="Ngày sinh (Tùy chọn)"
              rules={[
                {
                  validator: (_, value) => {
                    if (!value) return Promise.resolve();
                    const dateStr = value.format('YYYY-MM-DD');
                    const ageCheck = validateAge(dateStr, 15);
                    return ageCheck.isValid
                      ? Promise.resolve()
                      : Promise.reject(new Error(ageCheck.error));
                  }
                }
              ]}
            >
              <DatePicker style={{ width: '100%' }} placeholder="Chọn ngày" format="DD/MM/YYYY" />
            </Form.Item>
          </Col>
          <Col span={12}>
            <Form.Item
              name="gender"
              label="Giới tính (Tùy chọn)"
            >
              <Select placeholder="Chọn giới tính">
                <Select.Option value="male">Nam</Select.Option>
                <Select.Option value="female">Nữ</Select.Option>
                <Select.Option value="other">Khác</Select.Option>
              </Select>
            </Form.Item>
          </Col>
        </Row>

        <Form.Item
          name="address"
          label="Địa chỉ thường trú (Tùy chọn)"
          rules={[
            {
              validator: (_, value) => {
                if (!value) return Promise.resolve();
                if (value.trim().length < 10) {
                  return Promise.reject(new Error('Vui lòng nhập địa chỉ chi tiết (tối thiểu 10 ký tự, gồm số nhà, tên đường, xã/phường) để thuận tiện nhận diện liên lạc'));
                }
                return Promise.resolve();
              }
            }
          ]}
        >
          <Input.TextArea placeholder="Số nhà, đường, quận/huyện, tỉnh/thành phố..." rows={3} />
        </Form.Item>
      </Form>
    </Modal>
  );
};
