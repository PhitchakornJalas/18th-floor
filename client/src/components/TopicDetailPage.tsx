import React, { useState } from 'react';
import './TopicDetailPage.css';

interface TopicDetailPageProps {
  onBack: () => void;
}

// Mock ข้อมูลกระทู้
const MOCK_TOPIC = {
  id: 101,
  category: 'เขียนโปรแกรม / Dev',
  title: 'ปรึกษาแนวทางการออกแบบ Database สำหรับระบบจัดการผู้ใช้งาน',
  author: 'CodeLover',
  authorInitial: 'C',
  createdAt: 'วันนี้ เมื่อ 10:30 น.',
  content: `สวัสดีครับ ตอนนี้กำลังทำโปรเจกต์พัฒนาระบบ Web Application ที่ใช้ ASP.NET Core เชื่อมต่อกับ PostgreSQL 
อยากขอคำปรึกษาพี่ๆ เพื่อนๆ ว่าการแบ่ง Layer ระหว่าง Domain Entities กับ Data Access ควรจัดการเรื่องการทำ Migration และ Soft Delete อย่างไรให้ Clean ที่สุดครับ 

ตอนนี้ลองใช้ EF Core แล้วรู้สึกว่าเวลาใส่ Fluent API เยอะๆ โค้ดเริ่มยาว ขอบคุณทุกคำแนะนำล่วงหน้าครับ!`,
  tags: ['postgresql', 'efcore', 'dotnet', 'clean-architecture'],
  likes: 12,
  views: 184,
};

// Mock ข้อมูลความคิดเห็น
const INITIAL_COMMENTS = [
  {
    id: 1,
    author: 'SeniorDev',
    authorInitial: 'S',
    createdAt: '15 นาทีที่แล้ว',
    content: 'แนะนำแยก EntityConfiguration ออกมาเป็นไฟล์ละ Class ครับ โดยใช้ IEntityTypeConfiguration<T> จะช่วยให้ OnModelCreating สะอาดขึ้นมาก',
    likes: 5,
  },
  {
    id: 2,
    author: 'ArchNinja',
    authorInitial: 'A',
    createdAt: '5 นาทีที่แล้ว',
    content: 'ส่วน Soft Delete แนะนำใช้ Global Query Filters ใน EF Core ได้เลยครับ ดัก IsDeleted == false ไว้รอบเดียวจบ สบายขึ้นเยอะ',
    likes: 2,
  },
];

export const TopicDetailPage: React.FC<TopicDetailPageProps> = ({ onBack }) => {
  const [comments, setComments] = useState(INITIAL_COMMENTS);
  const [newComment, setNewComment] = useState('');
  const [likesCount, setLikesCount] = useState(MOCK_TOPIC.likes);
  const [isLiked, setIsLiked] = useState(false);

  const handleLike = () => {
    if (isLiked) {
      setLikesCount(likesCount - 1);
      setIsLiked(false);
    } else {
      setLikesCount(likesCount + 1);
      setIsLiked(true);
    }
  };

  const handleAddComment = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newComment.trim()) return;

    const commentItem = {
      id: Date.now(),
      author: 'ผู้ใช้งานทดสอบ',
      authorInitial: 'ผ',
      createdAt: 'เมื่อสักครู่',
      content: newComment,
      likes: 0,
    };

    setComments([...comments, commentItem]);
    setNewComment('');
  };

  return (
    <div className="topic-detail-layout">
      {/* Header ย่อยด้านบน */}
      <header className="detail-header">
        <div className="detail-header-inner">
          <button type="button" onClick={onBack} className="btn-back">
            ← กลับหน้าหลัก
          </button>
          <span className="detail-header-badge">{MOCK_TOPIC.category}</span>
          <div style={{ width: '80px' }} />
        </div>
      </header>

      <main className="detail-container">
        {/* ตัวกระทู้หลัก */}
        <article className="panel-card topic-main-card">
          <div className="topic-header-section">
            <span className="badge-category">{MOCK_TOPIC.category}</span>
            <h1 className="main-title">{MOCK_TOPIC.title}</h1>
            
            <div className="author-bar">
              <div className="author-avatar">{MOCK_TOPIC.authorInitial}</div>
              <div className="author-info">
                <span className="author-name">{MOCK_TOPIC.author}</span>
                <span className="post-date">โพสต์เมื่อ {MOCK_TOPIC.createdAt}</span>
              </div>
            </div>
          </div>

          <div className="topic-body-content">
            {MOCK_TOPIC.content.split('\n').map((paragraph, index) => (
              <p key={index}>{paragraph}</p>
            ))}
          </div>

          {/* Tags */}
          <div className="topic-tags">
            {MOCK_TOPIC.tags.map((tag) => (
              <span key={tag} className="tag-pill">#{tag}</span>
            ))}
          </div>

          {/* Action Button: Like & Views */}
          <div className="topic-footer-bar">
            <button 
              type="button" 
              className={`btn-like ${isLiked ? 'active' : ''}`}
              onClick={handleLike}
            >
              ❤️ {isLiked ? 'ถูกใจแล้ว' : 'ถูกใจ'} ({likesCount})
            </button>
            <span className="view-stat">👁️ เข้าชม {MOCK_TOPIC.views} ครั้ง</span>
          </div>
        </article>

        {/* ส่วนกล่องเขียน Comment */}
        <section className="panel-card comment-input-card">
          <h3 className="section-title">แสดงความคิดเห็น</h3>
          <form onSubmit={handleAddComment}>
            <textarea
              className="comment-textarea"
              placeholder="ร่วมแสดงความคิดเห็น แลกเปลี่ยน หรือตอบคำถามในกระทู้นี้..."
              rows={4}
              value={newComment}
              onChange={(e) => setNewComment(e.target.value)}
              required
            />
            <div className="comment-actions">
              <button type="submit" className="btn-submit-comment">
                ส่งความคิดเห็น
              </button>
            </div>
          </form>
        </section>

        {/* รายการความคิดเห็น */}
        <section className="panel-card comments-list-card">
          <h3 className="section-title">ความคิดเห็น ({comments.length})</h3>
          
          <div className="comments-feed">
            {comments.map((c, index) => (
              <div key={c.id} className="comment-item">
                <div className="comment-avatar">{c.authorInitial}</div>
                <div className="comment-body">
                  <div className="comment-meta">
                    <span className="comment-author">#{index + 1} {c.author}</span>
                    <span className="comment-time">{c.createdAt}</span>
                  </div>
                  <p className="comment-text">{c.content}</p>
                  <div className="comment-footer">
                    <button type="button" className="btn-mini-like">
                      🤍 ถูกใจ ({c.likes})
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>
      </main>
    </div>
  );
};