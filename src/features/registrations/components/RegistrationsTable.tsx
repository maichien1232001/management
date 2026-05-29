import React from 'react';
import { Table, Space, Tag, Button, Popconfirm, Typography } from 'antd';
import { CloseCircleOutlined } from '@ant-design/icons';
import { RegistrationDetail } from '../../../commons/types';
import { formatDate } from '../../../utils/helpers';

const { Text } = Typography;

interface RegistrationsTableProps {
  dataSource: RegistrationDetail[];
  onUnenroll: (id: string) => void;
}

export const RegistrationsTable: React.FC<RegistrationsTableProps> = ({
  dataSource,
  onUnenroll,
}) => {
  const columns = [
    {
      title: 'Học viên đăng ký',
      key: 'student',
      render: (_: any, record: RegistrationDetail) => (
        <Space direction="vertical" size={2}>
          <Text strong>{record.studentName}</Text>
          <Text type="secondary" style={{ fontSize: 12 }}>
            SĐT: {record.studentPhone} | Email: {record.studentEmail}
          </Text>
        </Space>
      ),
    },
    {
      title: 'Khóa học tiếp nhận',
      key: 'course',
      render: (_: any, record: RegistrationDetail) => (
        <Space direction="vertical" size={2}>
          <Space>
            <Tag color="indigo">{record.courseCode}</Tag>
            <Text strong>{record.courseName}</Text>
          </Space>
        </Space>
      ),
    },
    {
      title: 'Thời điểm ghi danh',
      dataIndex: 'registeredAt',
      key: 'registeredAt',
      render: (text: string) => <Text type="secondary">{formatDate(text)}</Text>,
      width: 180,
    },
    {
      title: 'Thao tác',
      key: 'actions',
      render: (_: any, record: RegistrationDetail) => (
        <Popconfirm
          title="Hủy đăng ký lớp học?"
          description="Hành động này sẽ xóa học viên khỏi sĩ số lớp. Dữ liệu tổng hợp sẽ được cập nhật đồng bộ ngay lập tức."
          onConfirm={() => onUnenroll(record.id)}
          okText="Hủy đăng ký"
          cancelText="Giữ lại"
          okButtonProps={{ danger: true }}
        >
          <Button
            type="link"
            danger
            icon={<CloseCircleOutlined />}
            style={{ padding: 0 }}
          >
            Hủy đăng ký
          </Button>
        </Popconfirm>
      ),
      width: 140,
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
        showTotal: (total) => `Tổng số: ${total} lượt đăng ký`,
      }}
      scroll={{ x: 'max-content' }}
      locale={{ emptyText: 'Chưa tìm thấy bản ghi đăng ký nào phù hợp' }}
    />
  );
};
