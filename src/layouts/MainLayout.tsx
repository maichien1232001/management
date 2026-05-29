import React, { useState, useEffect } from 'react';
import { Layout, Menu, Button, Space, Typography, Popconfirm, message } from 'antd';
import {
  DashboardOutlined,
  UserOutlined,
  BookOutlined,
  FileTextOutlined,
  ReloadOutlined
} from '@ant-design/icons';
import { useAppStore } from '../store/useAppStore';

const { Header, Sider, Content } = Layout;
const { Title, Text } = Typography;

interface MainLayoutProps {
  children: React.ReactNode;
  activeKey: string;
  onChangeKey: (key: string) => void;
}

export const MainLayout: React.FC<MainLayoutProps> = ({ children, activeKey, onChangeKey }) => {
  const { resetToDefault } = useAppStore();
  const [time, setTime] = useState<string>('');

  // Cập nhật đồng hồ thời gian thực ở Header
  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      const options: Intl.DateTimeFormatOptions = {
        weekday: 'long',
        year: 'numeric',
        month: '2-digit',
        day: '2-digit',
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
        hour12: false
      };
      setTime(now.toLocaleDateString('vi-VN', options));
    };

    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  const handleResetData = () => {
    resetToDefault();
    message.success('Đã khôi phục dữ liệu mẫu thành công.');
  };

  const menuItems = [
    {
      key: 'dashboard',
      icon: <DashboardOutlined style={{ fontSize: '18px' }} />,
      label: 'Tổng quan số liệu',
    },
    {
      key: 'students',
      icon: <UserOutlined style={{ fontSize: '18px' }} />,
      label: 'Quản lý học viên',
    },
    {
      key: 'courses',
      icon: <BookOutlined style={{ fontSize: '18px' }} />,
      label: 'Quản lý khóa học',
    },
    {
      key: 'registrations',
      icon: <FileTextOutlined style={{ fontSize: '18px' }} />,
      label: 'Đăng ký & Hủy lớp',
    },
  ];

  return (
    <Layout style={{ height: '100vh', overflow: 'hidden' }}>
      {/* Sidebar Trái */}
      <Sider
        breakpoint="lg"
        collapsedWidth="0"
        width={260}
        style={{
          boxShadow: '4px 0 24px 0 rgba(15, 23, 42, 0.15)',
          zIndex: 10,
        }}
      >
        <div style={{
          height: 72,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          padding: '0 24px',
          borderBottom: '1px solid #1e293b',
          background: '#0f172a'
        }}>
          <Space size={8}>
            <div style={{
              width: 32,
              height: 32,
              borderRadius: 8,
              background: 'linear-gradient(135deg, #6366f1 0%, #4f46e5 100%)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              boxShadow: '0 0 12px rgba(99, 102, 241, 0.6)'
            }}>
              <span style={{ color: '#fff', fontWeight: 'bold', fontSize: 18 }}>Ω</span>
            </div>
            <Title level={4} style={{ color: '#fff', margin: 0, letterSpacing: '0.5px' }}>
              Antigravity Hub
            </Title>
          </Space>
        </div>

        <Menu
          theme="dark"
          mode="inline"
          selectedKeys={[activeKey]}
          items={menuItems}
          onClick={({ key }) => onChangeKey(key)}
          style={{ paddingTop: 16 }}
        />
      </Sider>

      {/* Phần Layout Phải */}
      <Layout style={{ height: '100vh', display: 'flex', flexDirection: 'column' }}>
        {/* Header trên */}
        <Header 
          className="app-header"
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            borderBottom: '1px solid #e2e8f0',
            boxShadow: '0 1px 4px 0 rgba(0,0,0,0.02)',
            background: '#fff',
            height: 72,
            padding: '0 24px',
          }}
        >
          <div className="hide-on-mobile" style={{ display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
            <Text type="secondary" style={{ fontSize: '12px', lineHeight: '1.2', display: 'block' }}>Hệ thống quản trị đào tạo</Text>
            <div style={{ fontWeight: 600, fontSize: '14px', color: '#334155', marginTop: '4px', lineHeight: '1.2' }}>
              {time}
            </div>
          </div>

          <Space size={16}>
            <Popconfirm
              title="Khôi phục dữ liệu?"
              description="Hành động này sẽ thiết lập lại toàn bộ dữ liệu mẫu ban đầu."
              onConfirm={handleResetData}
              okText="Đồng ý"
              cancelText="Hủy"
              okButtonProps={{ danger: true }}
            >
              <Button
                type="dashed"
                danger
                icon={<ReloadOutlined />}
                className="header-reset-btn"
                style={{ borderRadius: 6 }}
              >
                <span className="hide-on-mobile">Reset Dữ liệu Mẫu</span>
              </Button>
            </Popconfirm>
            <div className="header-user-badge" style={{
              display: 'flex',
              alignItems: 'center',
              gap: '8px',
              padding: '4px 12px',
              borderRadius: '20px',
              background: '#f1f5f9',
              border: '1px solid #e2e8f0'
            }}>
              <span className="status-dot active" style={{ margin: 0 }} />
              <Text strong style={{ fontSize: 13, color: '#334155' }}>Nhân viên vận hành</Text>
            </div>
          </Space>
        </Header>

        {/* Nội dung Content chính */}
        <Content style={{
          padding: '24px',
          overflowY: 'auto',
          flex: 1,
          display: 'flex',
          flexDirection: 'column',
          background: '#f8fafc',
        }}>
          <div className="animate-fade-in" style={{ flex: 1 }}>
            {children}
          </div>
        </Content>
      </Layout>
    </Layout>
  );
};
