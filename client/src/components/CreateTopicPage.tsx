import React, { useState } from 'react';
import './CreateTopicPage.css';

interface CreateTopicPageProps {
  onBack: () => void;
  onSubmitSuccess: () => void;
}

const CATEGORY_OPTIONS = [
  { id: 'general', name: 'พูดคุยทั่วไป' },
  { id: 'tech', name: 'ไอที & เทคโนโลยี' },
  { id: 'dev', name: 'เขียนโปรแกรม / Dev' },
  { id: 'market', name: 'ตลาดซื้อขาย' },
];

export const CreateTopicPage: React.FC<CreateTopicPageProps> = ({ onBack, onSubmitSuccess }) => {
  const [title, setTitle] = useState('');
  const [category, setCategory] = useState(CATEGORY_OPTIONS[0].id);
  const [content, setContent] = useState('');
  const [tags, setTags] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !content.trim()) {
      alert('กรุณากรอกหัวข้อและเนื้อหากระทู้');
      return;
    }
    // จำลองการส่งข้อมูล
    alert('โพสต์กระทู้เรียบร้อยแล้ว (จำลอง)');
    onSubmitSuccess();
  };

  return (
    <div className="create-topic-layout">
      {/* Header ย่อยด้านบน */}
      <header className="topic-header">
        <div className="topic-header-inner">
          <button type="button" onClick={onBack} className="btn-back">
            ← ย้อนกลับ
          </button>
          <h2>ตั้งกระทู้ใหม่</h2>
          <div style={{ width: '80px' }} /> {/* ตัวจัดบาลานซ์กึ่งกลาง */}
        </div>
      </header>

      {/* แบบฟอร์มกรอกกระทู้ */}
      <main className="topic-form-container">
        <form onSubmit={handleSubmit} className="topic-form-card">
          {/* เลือกห้อง */}
          <div className="form-item">
            <label htmlFor="topic-category">เลือกห้องพูดคุย</label>
            <select
              id="topic-category"
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className="form-select"
            >
              {CATEGORY_OPTIONS.map((cat) => (
                <option key={cat.id} value={cat.id}>
                  {cat.name}
                </option>
              ))}
            </select>
          </div>

          {/* หัวข้อกระทู้ */}
          <div className="form-item">
            <label htmlFor="topic-title">หัวข้อกระทู้</label>
            <input
              id="topic-title"
              type="text"
              placeholder="ระบุหัวข้อกระทู้ให้กระชับและชัดเจน..."
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              maxLength={120}
              className="form-input"
              required
            />
            <span className="char-count">{title.length} / 120</span>
          </div>

          {/* เนื้อหากระทู้ */}
          <div className="form-item">
            <label htmlFor="topic-content">เนื้อหา</label>
            <textarea
              id="topic-content"
              placeholder="เขียนรายละเอียดเนื้อหา คำถาม หรือสิ่งที่ต้องการแชร์ที่นี่..."
              value={content}
              onChange={(e) => setContent(e.target.value)}
              rows={8}
              className="form-textarea"
              required
            />
          </div>

          {/* ป้ายกำกับ / Tags */}
          <div className="form-item">
            <label htmlFor="topic-tags">แท็ก (คั่นด้วยเครื่องหมายจุลภาค ,)</label>
            <input
              id="topic-tags"
              type="text"
              placeholder="เช่น react, aspnet, dotnet, database"
              value={tags}
              onChange={(e) => setTags(e.target.value)}
              className="form-input"
            />
          </div>

          {/* แถบปุ่ม Action */}
          <div className="form-actions">
            <button type="button" onClick={onBack} className="btn-cancel">
              ยกเลิก
            </button>
            <button type="submit" className="btn-submit-topic">
              เผยแพร่กระทู้
            </button>
          </div>
        </form>
      </main>
    </div>
  );
};