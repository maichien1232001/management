import React, { useMemo } from 'react';
import { Row, Col, Card, Progress, Table, Tag, Typography, Alert, Space } from 'antd';
import {
  UserOutlined,
  BookOutlined,
  FileTextOutlined,
  PercentageOutlined,
  ExclamationCircleOutlined
} from '@ant-design/icons';
import { useAppStore } from '../../store/useAppStore';
import { useCourses } from '../../hooks/useCourses';
import { useRegistrations } from '../../hooks/useRegistrations';
import { MetricsCard } from '../../components/MetricsCard';
import { formatDate } from '../../utils/helpers';

const { Title, Text, Paragraph } = Typography;

export const Dashboard: React.FC = () => {
  const { students } = useAppStore();
  const { courses } = useCourses();
  const { registrations } = useRegistrations();

  // Tính toán các chỉ số Dashboard nâng cao
  const metrics = useMemo(() => {
    const totalStudents = students.length;
    const openCourses = courses.filter((c) => c.status === 'open');
    const totalOpenCourses = openCourses.length;
    const totalRegistrations = registrations.length;

    // Tổng sức chứa của tất cả các khóa học đang mở
    const totalOpenCapacity = openCourses.reduce((sum, c) => sum + c.capacity, 0);
    // Tổng số học viên đã đăng ký vào các khóa học đang mở
    const openRegistrationsCount = registrations.filter((r) => 
      openCourses.some((oc) => oc.id === r.courseId)
    ).length;

    const occupancyRate = totalOpenCapacity > 0 
      ? Math.min(100, Math.round((openRegistrationsCount / totalOpenCapacity) * 100 * 10) / 10)
      : 0;

    return {
      totalStudents,
      totalOpenCourses,
      totalRegistrations,
      occupancyRate,
      totalOpenCapacity,
      openRegistrationsCount
    };
  }, [students, courses, registrations]);

  // Các khóa học sắp đầy (lấp đầy từ 80% trở lên hoặc còn <= 1 chỗ trống)
  const criticalCourses = useMemo(() => {
    return courses
      .filter((c) => c.status === 'open' && (c.occupancyRate >= 80 || c.spotsLeft <= 1))
      .sort((a, b) => b.occupancyRate - a.occupancyRate);
  }, [courses]);

  // Top 5 đăng ký mới nhất
  const recentRegistrations = useMemo(() => {
    return [...registrations]
      .sort((a, b) => new Date(b.registeredAt).getTime() - new Date(a.registeredAt).getTime())
      .slice(0, 5);
  }, [registrations]);

  // Chọn màu cho Progress Bar dựa trên phần trăm lấp đầy
  const getProgressColor = (rate: number) => {
    if (rate >= 90) return '#ef4444'; // Đỏ (Quá tải)
    if (rate >= 75) return '#f59e0b'; // Cam (Sắp đầy)
    return '#6366f1'; // Indigo (An toàn)
  };

  const recentRegColumns = [
    {
      title: 'Học viên',
      dataIndex: 'studentName',
      key: 'studentName',
      render: (text: string) => <Text strong>{text}</Text>,
    },
    {
      title: 'Khóa học',
      dataIndex: 'courseName',
      key: 'courseName',
      render: (text: string, record: any) => (
        <Space direction="vertical" size={0}>
          <Text>{text}</Text>
          <Tag color="blue">{record.courseCode}</Tag>
        </Space>
      ),
    },
    {
      title: 'Thời gian',
      dataIndex: 'registeredAt',
      key: 'registeredAt',
      render: (text: string) => <Text type="secondary">{formatDate(text)}</Text>,
    },
  ];

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
      {/* Khung chào hỏi */}
      <div style={{
        background: 'linear-gradient(135deg, #1e1b4b 0%, #0f172a 100%)',
        padding: '24px 32px',
        borderRadius: 16,
        color: '#fff',
        boxShadow: '0 10px 25px -5px rgba(15, 23, 42, 0.3)'
      }}>
        <Title level={3} style={{ color: '#fff', margin: '0 0 8px 0' }}>
          Chào mừng quay trở lại, Người quản lý.
        </Title>
        <Paragraph style={{ color: '#94a3b8', margin: 0, fontSize: 14 }}>
          Hệ thống đào tạo đang vận hành ổn định. Dưới đây là tóm tắt nhanh hiệu suất lấp đầy và tuyển sinh các lớp học.
        </Paragraph>
      </div>

      {/* Dãy Metric Cards */}
      <Row gutter={[20, 20]}>
        <Col xs={24} sm={12} lg={6}>
          <MetricsCard
            title="TỔNG SỐ HỌC VIÊN"
            value={metrics.totalStudents}
            icon={<UserOutlined />}
            color="#6366f1"
            suffix="học viên"
          />
        </Col>
        <Col xs={24} sm={12} lg={6}>
          <MetricsCard
            title="KHÓA HỌC ĐANG MỞ"
            value={metrics.totalOpenCourses}
            icon={<BookOutlined />}
            color="#10b981"
            suffix="khóa"
          />
        </Col>
        <Col xs={24} sm={12} lg={6}>
          <MetricsCard
            title="LƯỢT ĐĂNG KÝ HOẠT ĐỘNG"
            value={metrics.totalRegistrations}
            icon={<FileTextOutlined />}
            color="#3b82f6"
            suffix="lượt"
          />
        </Col>
        <Col xs={24} sm={12} lg={6}>
          <MetricsCard
            title="TỶ LỆ LẤP ĐẦY CHUNG"
            value={`${metrics.occupancyRate}%`}
            icon={<PercentageOutlined />}
            color={getProgressColor(metrics.occupancyRate)}
            subValue={`Sĩ số thực tế: ${metrics.openRegistrationsCount}/${metrics.totalOpenCapacity}`}
          />
        </Col>
      </Row>

      {/* Khu vực chi tiết */}
      <Row gutter={[24, 24]}>
        {/* Cột trái: Tỷ lệ lấp đầy & Khóa học quá tải */}
        <Col xs={24} lg={12} style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
          <Card
            title="Hiệu suất lấp đầy hệ thống"
            bordered={false}
            style={{ borderRadius: 12 }}
          >
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', padding: '16px 0', gap: 16 }}>
              <Progress
                type="dashboard"
                percent={metrics.occupancyRate}
                strokeColor={getProgressColor(metrics.occupancyRate)}
                size={160}
                strokeWidth={10}
              />
              <div style={{ textAlign: 'center' }}>
                <Title level={4} style={{ margin: 0, color: '#334155' }}>
                  {metrics.occupancyRate}% Sức Chứa Đang Sử Dụng
                </Title>
                <Text type="secondary" style={{ fontSize: 13 }}>
                  Dựa trên tổng sĩ số của {metrics.totalOpenCourses} khóa học đang mở tuyển sinh.
                </Text>
              </div>
            </div>
          </Card>

          <Card
            title={
              <Space>
                <ExclamationCircleOutlined style={{ color: '#e11d48' }} />
                <span>Các lớp sắp đầy / Đang quá tải ({criticalCourses.length})</span>
              </Space>
            }
            bordered={false}
            style={{ borderRadius: 12 }}
          >
            {criticalCourses.length === 0 ? (
              <Alert
                message="Trạng thái tuyển sinh cân bằng"
                description="Hiện tại không có khóa học nào sắp đạt giới hạn sĩ số. Tất cả các lớp đang mở đều còn nhiều chỗ trống."
                type="success"
                showIcon
              />
            ) : (
              <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
                {criticalCourses.map((course) => (
                  <div
                    key={course.id}
                    style={{
                      padding: '12px 16px',
                      borderRadius: 8,
                      background: '#f8fafc',
                      border: '1px solid #e2e8f0',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between'
                    }}
                  >
                    <div>
                      <Space>
                        <Tag color="red">{course.code}</Tag>
                        <Text strong>{course.name}</Text>
                      </Space>
                      <div style={{ marginTop: 4 }}>
                        <Text type="secondary" style={{ fontSize: 12 }}>
                          Giới hạn lớp: {course.capacity} | Đã đăng ký:{' '}
                          <Text strong>{course.enrolledCount}</Text> | Còn trống:{' '}
                          <Text strong color="red">{course.spotsLeft}</Text>
                        </Text>
                      </div>
                    </div>
                    <div style={{ width: 120, textAlign: 'right' }}>
                      <Progress
                        percent={course.occupancyRate}
                        size="small"
                        strokeColor={getProgressColor(course.occupancyRate)}
                        status={course.isFull ? 'exception' : 'active'}
                      />
                    </div>
                  </div>
                ))}
              </div>
            )}
          </Card>
        </Col>

        {/* Cột phải: Đăng ký mới nhất */}
        <Col xs={24} lg={12}>
          <Card
            title="Lượt đăng ký lớp học mới nhất"
            bordered={false}
            style={{ borderRadius: 12, height: '100%' }}
          >
            <Table
              dataSource={recentRegistrations}
              columns={recentRegColumns}
              rowKey="id"
              pagination={false}
              size="middle"
              locale={{ emptyText: 'Chưa có hoạt động ghi danh nào được thực hiện' }}
            />
          </Card>
        </Col>
      </Row>
    </div>
  );
};
