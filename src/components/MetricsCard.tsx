import React from 'react';
import { Card, Space, Typography } from 'antd';

const { Text, Title } = Typography;

interface MetricsCardProps {
  title: string;
  value: number | string;
  icon: React.ReactNode;
  color: string; // HEX or standard color token
  suffix?: string;
  subValue?: string;
}

export const MetricsCard: React.FC<MetricsCardProps> = ({
  title,
  value,
  icon,
  color,
  suffix = '',
  subValue,
}) => {
  return (
    <Card
      className="hover-card"
      bordered={false}
      style={{
        borderRadius: 12,
        boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.05), 0 2px 4px -2px rgb(0 0 0 / 0.05)',
        borderLeft: `4px solid ${color}`,
        background: '#ffffff',
        overflow: 'hidden',
        height: 115, // Cố định chiều cao để tất cả card bằng nhau
      }}
      styles={{
        body: {
          padding: '16px 20px',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
        }
      }}
    >
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', width: '100%' }}>
        <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
          <Text type="secondary" style={{ fontSize: 13, fontWeight: 500, display: 'block', marginBottom: 2 }}>
            {title}
          </Text>
          <Space align="baseline" style={{ marginBottom: subValue ? 2 : 0 }}>
            <Title level={2} style={{ margin: 0, fontWeight: 700, color: '#1e293b', fontSize: 24, lineHeight: '1.2' }}>
              {value}
            </Title>
            {suffix && <Text type="secondary" style={{ fontSize: 13 }}>{suffix}</Text>}
          </Space>
          {subValue && (
            <div style={{ marginTop: 2 }}>
              <Text type="secondary" style={{ fontSize: 11, color: '#64748b' }}>{subValue}</Text>
            </div>
          )}
        </div>
        <div style={{
          width: 42,
          height: 42,
          borderRadius: 10,
          backgroundColor: `${color}15`, // Thêm độ mờ
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          color: color,
          fontSize: 20,
          flexShrink: 0
        }}>
          {icon}
        </div>
      </div>
    </Card>
  );
};
