import React, { useState } from 'react';
import './LoginPage.css';

interface LoginPageProps {
  onLoginSuccess: () => void;
}

export const LoginPage: React.FC<LoginPageProps> = ({ onLoginSuccess }) => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onLoginSuccess();
  };

  return (
    <div className="login-container">
      <div className="login-card">
        {/* Brand Header */}
        <div className="login-brand">
          <div className="brand-badge">18F</div>
          <h1 className="brand-name">18th-floor</h1>
          <p className="brand-subtitle">พื้นที่คอมมูนิตี้แลกเปลี่ยนเรื่องราวและความคิดเห็น</p>
        </div>

        <form onSubmit={handleSubmit} className="login-form">
          <div className="form-group">
            <label htmlFor="username">ชื่อผู้ใช้ / อีเมล</label>
            <input
              id="username"
              type="text"
              placeholder="กรอกชื่อผู้ใช้สำหรับเข้าสู่ระบบ"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="password">รหัสผ่าน</label>
            <input
              id="password"
              type="password"
              placeholder="กรอกรหัสผ่าน"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>

          <button type="submit" className="login-button">
            เข้าสู่ระบบ
          </button>
        </form>

        <div className="login-footer">
          <span>ยินดีต้อนรับสู่สังคมของชาวชั้น 18</span>
        </div>
      </div>
    </div>
  );
};