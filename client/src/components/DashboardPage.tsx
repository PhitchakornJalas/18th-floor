import React, { useState } from 'react';
import './DashboardPage.css';

interface DashboardPageProps {
  onLogout: () => void;
  onCreateTopic: () => void;
  onSelectTopic: (topicId: number) => void;
}

// 1. Mock Data สำหรับห้องพูดคุย (Categories)
const CATEGORIES = [
  { id: 'all', name: 'ทั้งหมด', count: 48 },
  { id: 'general', name: 'พูดคุยทั่วไป', count: 18 },
  { id: 'tech', name: 'ไอที & เทคโนโลยี', count: 12 },
  { id: 'dev', name: 'เขียนโปรแกรม / Dev', count: 10 },
  { id: 'market', name: 'ตลาดซื้อขาย', count: 8 },
];

// 2. Mock Data สำหรับกระทู้ไฮไลต์ (Featured Topics)
const HIGHLIGHT_TOPICS = [
  {
    id: 1,
    title: '🔥 กฎระเบียบและข้อควรปฏิบัติในการใช้งาน Webboard ประจำปี',
    author: 'Admin',
    category: 'ประกาศ',
    views: 1250,
    comments: 0,
  },
  {
    id: 2,
    title: '⭐ สรุปเทรนด์เทคโนโลยีและ Tech Stack น่าจับตามอง',
    author: 'DevMaster',
    category: 'ไอที & เทคโนโลยี',
    views: 890,
    comments: 34,
  },
];

// 3. Mock Data สำหรับรายการกระทู้ทั่วไป
const MOCK_POSTS = [
  {
    id: 101,
    title: 'ปรึกษาแนวทางการออกแบบ Database สำหรับระบบจัดการผู้ใช้งาน',
    author: 'CodeLover',
    category: 'เขียนโปรแกรม / Dev',
    time: '10 นาทีที่แล้ว',
    likes: 12,
    comments: 5,
  },
  {
    id: 102,
    title: 'แชร์ประสบการณ์การเซ็ต Docker Compose ใช้งานร่วมกับ PostgreSQL',
    author: 'DockerNoob',
    category: 'เขียนโปรแกรม / Dev',
    time: '1 ชั่วโมงที่แล้ว',
    likes: 24,
    comments: 8,
  },
  {
    id: 103,
    title: 'มีใครกำลังมองหาจอมอนิเตอร์สำหรับทำงานเขียนโค้ดบ้างไหมครับ มีรุ่นแนะนำไหม',
    author: 'Somchai99',
    category: 'ไอที & เทคโนโลยี',
    time: '3 ชั่วโมงที่แล้ว',
    likes: 7,
    comments: 15,
  },
  {
    id: 104,
    title: 'ตามหาหนังสือมือสอง สภาพดี นัดรับตามแนวรถไฟฟ้าได้ครับ',
    author: 'BookWorm',
    category: 'ตลาดซื้อขาย',
    time: '5 ชั่วโมงที่แล้ว',
    likes: 3,
    comments: 2,
  },
];

export const DashboardPage: React.FC<DashboardPageProps> = ({
  onLogout,
  onCreateTopic,
  onSelectTopic }) => {
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');

  return (
    <div className="webboard-layout">
      {/* Navbar ด้านบน */}
      <header className="webboard-header">
        <div className="header-inner">
          <div className="logo-area">
            <span className="logo-badge">🏢</span>
            <h2>18th-floor</h2>
          </div>
          <div className="user-nav">
            <span className="user-tag">ผู้ใช้งานทดสอบ</span>
            <button onClick={onLogout} className="btn-logout">
              ออกจากระบบ
            </button>
          </div>
        </div>
      </header>

      {/* Main Container */}
      <main className="webboard-container">
        {/* แถบค้นหา และ ปุ่มสร้างกระทู้ */}
        <section className="action-bar">
          <div className="search-box">
            <input
              type="text"
              placeholder="ค้นหากระทู้, คำค้นหา, หรือชื่อผู้ใช้..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
            <button type="button" className="btn-search">ค้นหา</button>
          </div>
          <button
            type="button"
            className="btn-create-topic"
            onClick={onCreateTopic}
          >
            + ตั้งกระทู้ใหม่
          </button>
        </section>

        {/* แถบประกาศข่าวสาร (Announcement Banner) */}
        <section className="announcement-banner">
          <div className="announcement-tag">📢 ประกาศ</div>
          <div className="announcement-text">
            ยินดีต้อนรับสู่ 18th-floor Webboard! พื้นที่เปิดกว้างสำหรับพูดคุยและแลกเปลี่ยนความรู้
          </div>
        </section>

        {/* ส่วนเนื้อหาหลัก: แยก 2 ฝั่ง (ซ้าย: รายการห้อง / ขวา: กระทู้) */}
        <div className="content-grid">
          {/* ฝั่งซ้าย: ห้องพูดคุย (Categories) */}
          <aside className="sidebar-categories">
            <div className="panel-card">
              <h3 className="panel-title">ห้องพูดคุย</h3>
              <ul className="category-list">
                {CATEGORIES.map((cat) => (
                  <li
                    key={cat.id}
                    className={`category-item ${selectedCategory === cat.id ? 'active' : ''}`}
                    onClick={() => setSelectedCategory(cat.id)}
                  >
                    <span>{cat.name}</span>
                    <span className="item-count">{cat.count}</span>
                  </li>
                ))}
              </ul>
            </div>
          </aside>

          {/* ฝั่งขวา: ไฮไลต์ และ รายการกระทู้ */}
          <section className="posts-section">
            {/* กระทู้ Highlight */}
            <div className="panel-card highlight-panel">
              <h3 className="panel-title">📌 กระทู้แนะนำ & ปักหมุด</h3>
              <div className="highlight-list">
                {HIGHLIGHT_TOPICS.map((item) => (
                  <div key={item.id} className="highlight-item" onClick={() => onSelectTopic(item.id)}>
                    <div className="highlight-header">
                      <span className="badge-highlight">{item.category}</span>
                      <h4 className="highlight-title">{item.title}</h4>
                    </div>
                    <div className="post-meta">
                      <span>โดย: <b>{item.author}</b></span>
                      <span>👁️ {item.views}</span>
                      <span>💬 {item.comments}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* รายการกระทู้ล่าสุด */}
            <div className="panel-card">
              <div className="posts-header">
                <h3 className="panel-title">กระทู้ล่าสุด</h3>
                <span className="filter-label">แสดงตาม: ล่าสุด</span>
              </div>

              <div className="post-feed">
                {MOCK_POSTS.map((post) => (
                  <article key={post.id} className="post-row" onClick={() => onSelectTopic(post.id)}>
                    <div className="post-avatar">
                      {post.author.charAt(0).toUpperCase()}
                    </div>
                    <div className="post-details">
                      <div className="post-topic-header">
                        <span className="badge-category">{post.category}</span>
                        <h4 className="post-title">{post.title}</h4>
                      </div>
                      <div className="post-meta">
                        <span>โดย: <b>{post.author}</b></span>
                        <span>• {post.time}</span>
                        <span>❤️ {post.likes}</span>
                        <span>💬 {post.comments} ความคิดเห็น</span>
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          </section>
        </div>
      </main>
    </div>
  );
};