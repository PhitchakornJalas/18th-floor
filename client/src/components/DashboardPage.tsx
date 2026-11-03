import React from 'react';
import './DashboardPage.css';

interface DashboardPageProps {
  onLogout: () => void;
}

export const DashboardPage: React.FC<DashboardPageProps> = ({ onLogout }) => {
  return (
    <div className="dashboard-container">
      <div className="dashboard-content">
        <h1>ยินดีต้อนรับสู่ระบบ</h1>
        <p>เข้าสู่ระบบเรียบร้อยแล้ว (หน้านี้พร้อมสำหรับใส่เนื้อหาถัดไป)</p>
        <button onClick={onLogout} className="logout-button">
          ออกจากระบบ
        </button>
      </div>
    </div>
  );
};