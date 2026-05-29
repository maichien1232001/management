import React from 'react';
import { Table, Space, Tag, Button, Popconfirm, Typography } from 'antd';
import { EditOutlined, DeleteOutlined } from '@ant-design/icons';
import { Student } from '../../../commons/types';
import { formatDate } from '../../../utils/helpers';

const { Text } = Typography;

interface StudentTableProps {
  dataSource: Student[];
  onEdit: (student: Student) => void;
  onDelete: (id: string) => void;
  onViewDetails: (student: Student) => void;
}

export const StudentTable: React.FC<StudentTableProps> = ({
  dataSource,
  onEdit,
  onDelete,
  onViewDetails,
}) => {
  const columns = [
    {
      title: 'Mã số',
      dataIndex: 'id',
      key: 'id',
      render: (id: string) => <Tag color="geekblue">{id}</Tag>,
      width: 180,
    },
    {
      title: 'Họ và tên',
      dataIndex: 'name',
      key: 'name',
      render: (text: string, record: Student) => (
        <a onClick={() => onViewDetails(record)} style={{ fontWeight: 600 }}>
          {text}
        </a>
      ),
    },
    {
      title: 'Thông tin liên lạc',
      key: 'contact',
      render: (_: any, record: Student) => (
        <Space direction="vertical" size={2}>
          <Text style={{ fontSize: 13 }} copyable>{record.phone}</Text>
          <Text type="secondary" style={{ fontSize: 12 }} copyable>{record.email}</Text>
        </Space>
      ),
    },
    {
      title: 'Giới tính / Ngày sinh',
      key: 'genderDob',
      render: (_: any, record: Student) => (
        <Space size={6}>
          <Tag color={record.gender === 'male' ? 'blue' : record.gender === 'female' ? 'pink' : 'purple'}>
            {record.gender === 'male' ? 'Nam' : record.gender === 'female' ? 'Nữ' : 'Khác'}
          </Tag>
          <Text type="secondary" style={{ fontSize: 13 }}>{formatDate(record.dob)}</Text>
        </Space>
      ),
    },
    {
      title: 'Địa chỉ',
      dataIndex: 'address',
      key: 'address',
      ellipsis: true,
    },
    {
      title: 'Hành động',
      key: 'actions',
      render: (_: any, record: Student) => (
        <Space size={12}>
          <Button
            type="text"
            icon={<EditOutlined />}
            onClick={() => onEdit(record)}
            style={{ color: '#4f46e5' }}
          />
          <Popconfirm
            title="Xóa hồ sơ học viên?"
            description="Lưu ý: Xóa học viên sẽ tự động hủy tất cả lượt đăng ký khóa học liên quan của học viên này."
            onConfirm={() => onDelete(record.id)}
            okText="Xóa"
            cancelText="Hủy"
            okButtonProps={{ danger: true }}
          >
            <Button
              type="text"
              danger
              icon={<DeleteOutlined />}
            />
          </Popconfirm>
        </Space>
      ),
      width: 120,
    },
  ];

  return (
    <Table
      dataSource={dataSource}
      columns={columns}
      rowKey="id"
      pagination={{
        defaultPageSize: 5,
        showSizeChanger: true,
        pageSizeOptions: ['5', '10', '20', '50'],
        showTotal: (total) => `Tổng số: ${total} học viên`,
      }}
      scroll={{ x: 'max-content' }}
      locale={{ emptyText: 'Không tìm thấy học viên nào phù hợp' }}
    />
  );
};
