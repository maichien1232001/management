import React from 'react';
import { Table, Space, Tag, Button, Popconfirm, Badge, Progress, Typography } from 'antd';
import { EditOutlined, DeleteOutlined } from '@ant-design/icons';
import { CourseWithDetails } from '../../../hooks/useCourses';

const { Text, Paragraph } = Typography;

interface CourseTableProps {
  dataSource: CourseWithDetails[];
  onEdit: (course: CourseWithDetails) => void;
  onDelete: (id: string) => void;
}

export const CourseTable: React.FC<CourseTableProps> = ({
  dataSource,
  onEdit,
  onDelete,
}) => {
  // Render các Badge trạng thái sĩ số tuyển sinh trực quan
  const renderStatusBadge = (record: CourseWithDetails) => {
    if (record.status === 'closed') {
      return <Badge status="default" text={<Tag color="default">Đã đóng tuyển</Tag>} />;
    }
    
    if (record.isFull) {
      return <Badge status="warning" text={<Tag color="volcano">Đã đầy chỗ ({record.enrolledCount}/{record.capacity})</Tag>} />;
    }

    return (
      <Badge
        status="success"
        text={
          <Tag color="emerald" style={{ color: '#10b981', border: '1px solid #a7f3d0', background: '#ecfdf5' }}>
            Đang mở ({record.enrolledCount}/{record.capacity})
          </Tag>
        }
      />
    );
  };

  // Chọn màu cho Progress Bar dựa trên phần trăm lấp đầy
  const getProgressColor = (rate: number) => {
    if (rate >= 90) return '#ef4444'; // Đỏ (Quá tải)
    if (rate >= 75) return '#f59e0b'; // Cam (Sắp đầy)
    return '#6366f1'; // Indigo (An toàn)
  };

  const columns = [
    {
      title: 'Mã lớp',
      dataIndex: 'code',
      key: 'code',
      render: (code: string) => <Tag color="blue" style={{ fontWeight: 600 }}>{code}</Tag>,
      width: 130,
    },
    {
      title: 'Tên khóa học',
      dataIndex: 'name',
      key: 'name',
      render: (text: string, record: CourseWithDetails) => (
        <Space direction="vertical" size={2}>
          <Text strong style={{ fontSize: 14 }}>{text}</Text>
          <Paragraph type="secondary" style={{ margin: 0, fontSize: 12, maxWidth: 350 }} ellipsis={{ rows: 1 }}>
            {record.description || 'Chưa có mô tả khóa học'}
          </Paragraph>
        </Space>
      ),
    },
    {
      title: 'Trạng thái tuyển sinh',
      key: 'status',
      render: (_: any, record: CourseWithDetails) => renderStatusBadge(record),
      width: 200,
    },
    {
      title: 'Mức độ lấp đầy',
      key: 'occupancy',
      render: (_: any, record: CourseWithDetails) => {
        const percent = record.occupancyRate;
        const color = record.status === 'closed' ? '#cbd5e1' : getProgressColor(percent);
        return (
          <Space direction="vertical" size={0} style={{ width: '100%' }}>
            <Progress
              percent={percent}
              size="small"
              strokeColor={color}
              format={() => `${percent}%`}
              status={record.status === 'closed' ? 'normal' : record.isFull ? 'exception' : 'active'}
            />
            <Text type="secondary" style={{ fontSize: 11 }}>
              Còn trống: <Text strong>{record.spotsLeft}</Text> chỗ
            </Text>
          </Space>
        );
      },
      width: 180,
    },
    {
      title: 'Hành động',
      key: 'actions',
      render: (_: any, record: CourseWithDetails) => (
        <Space size={12}>
          <Button
            type="text"
            icon={<EditOutlined />}
            onClick={() => onEdit(record)}
            style={{ color: '#4f46e5' }}
          />
          <Popconfirm
            title="Xóa khóa học này?"
            description="Lưu ý: Hành động này sẽ tự động xóa tất cả các lượt đăng ký của học viên thuộc khóa học này."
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
        showTotal: (total) => `Tổng số: ${total} khóa học`,
      }}
      scroll={{ x: 'max-content' }}
    />
  );
};
