import { useState } from 'react';
import { ConfigProvider } from 'antd';
import viVN from 'antd/locale/vi_VN'; // Import ngôn ngữ Tiếng Việt cho các component antd (Table, Pagination, DatePicker...)
import { antTheme } from './commons/theme';
import { MainLayout } from './layouts/MainLayout';
import { Dashboard } from './features/dashboard/Dashboard';
import { Students } from './features/students/Students';
import { Courses } from './features/courses/Courses';
import { Registrations } from './features/registrations/Registrations';
import './App.css';

function App() {
  const [activeView, setActiveView] = useState<string>('dashboard');

  // Hàm render view thích hợp dựa trên tab điều hướng được chọn
  const renderView = () => {
    switch (activeView) {
      case 'dashboard':
        return <Dashboard />;
      case 'students':
        return <Students />;
      case 'courses':
        return <Courses />;
      case 'registrations':
        return <Registrations />;
      default:
        return <Dashboard />;
    }
  };

  return (
    <ConfigProvider theme={antTheme} locale={viVN}>
      <MainLayout activeKey={activeView} onChangeKey={setActiveView}>
        {renderView()}
      </MainLayout>
    </ConfigProvider>
  );
}

export default App;
