import { ThemeConfig } from 'antd';

export const antTheme: ThemeConfig = {
  token: {
    colorPrimary: '#6366f1', // Indigo hiện đại
    colorSuccess: '#10b981', // Emerald ngọc
    colorWarning: '#f59e0b', // Amber cam ấm
    colorError: '#ef4444',   // Rose đỏ nhạt
    colorInfo: '#3b82f6',    // Blue xanh dương
    borderRadius: 10,        // Bo góc mềm mại
    fontFamily: "'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif",
    
    // Màu nền bổ trợ
    colorBgLayout: '#f8fafc', // Xám Slate nhạt tinh tế
    colorBgContainer: '#ffffff',
    colorTextBase: '#1e293b', // Chữ Slate sẫm dễ đọc
  },
  components: {
    Layout: {
      headerBg: '#ffffff',
      siderBg: '#0f172a', // Sidebar Slate siêu tối tạo độ tương phản cực mạnh
      headerPadding: '0 24px',
    },
    Menu: {
      darkItemBg: '#0f172a',
      darkItemHoverBg: '#1e293b',
      darkItemSelectedBg: '#6366f1',
      darkItemSelectedColor: '#ffffff',
    },
    Card: {
      boxShadowTertiary: '0 4px 6px -1px rgb(0 0 0 / 0.1), 0 2px 4px -2px rgb(0 0 0 / 0.1)',
      borderRadiusLG: 12,
    },
    Table: {
      headerBg: '#f1f5f9',
      headerColor: '#475569',
      headerBorderRadius: 8,
    },
    Button: {
      controlHeight: 38,
      borderRadius: 8,
    },
    Input: {
      controlHeight: 38,
      borderRadius: 8,
    },
    Select: {
      controlHeight: 38,
      borderRadius: 8,
    },
    InputNumber: {
      controlHeight: 38,
      borderRadius: 8,
    },
    DatePicker: {
      controlHeight: 38,
      borderRadius: 8,
    }
  },
};
