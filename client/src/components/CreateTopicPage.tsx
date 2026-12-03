import React, { useEffect, useState } from 'react';
import './CreateTopicPage.css';
import { API_BASE_URL, type CategoryItem, type UserSession, uploadImages } from '../api';

interface CreateTopicPageProps {
  currentUser: UserSession;
  onBack: () => void;
  onSubmitSuccess: () => void;
}

export const CreateTopicPage: React.FC<CreateTopicPageProps> = ({
  currentUser,
  onBack,
  onSubmitSuccess,
}) => {
  const [categories, setCategories] = useState<CategoryItem[]>([]);
  const [categoryId, setCategoryId] = useState<number>(1);
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [tags, setTags] = useState('');
  const [selectedFiles, setSelectedFiles] = useState<File[]>([]);
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    fetch(`${API_BASE_URL}/api/categories`)
      .then((res) => res.json())
      .then((data: CategoryItem[]) => {
        setCategories(data);
        if (data.length > 0) setCategoryId(data[0].id);
      })
      .catch((err) => console.error('โหลดห้องพูดคุยไม่สำเร็จ:', err));
  }, []);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      setSelectedFiles(Array.from(e.target.files));
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !content.trim()) {
      alert('กรุณากรอกหัวข้อและเนื้อหากระทู้');
      return;
    }

    setSubmitting(true);
    try {
      // 1. อัปโหลดรูปภาพก่อน (ถ้ามี)
      const uploaded = await uploadImages(selectedFiles);
      const imageIds = uploaded.map((img) => img.id);

      // 2. แปลง string แท็กเป็น array
      const tagList = tags
        .split(',')
        .map((t) => t.trim())
        .filter((t) => t.length > 0);

      // 3. ส่งข้อมูลสร้างกระทู้
      const res = await fetch(`${API_BASE_URL}/api/topics`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          title,
          content,
          categoryId,
          authorId: currentUser.id,
          tags: tagList,
          imageIds,
        }),
      });

      if (!res.ok) {
        const err = await res.json();
        throw new Error(err.message || 'ตั้งกระทู้ไม่สำเร็จ');
      }

      onSubmitSuccess();
    } catch (error: any) {
      alert(error.message || 'เกิดข้อผิดพลาดในการตั้งกระทู้');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="create-topic-layout">
      <header className="topic-header">
        <div className="topic-header-inner">
          <button type="button" onClick={onBack} className="btn-back">
            ← ย้อนกลับ
          </button>
          <h2>ตั้งกระทู้ใหม่</h2>
          <div style={{ width: '80px' }} />
        </div>
      </header>

      <main className="topic-form-container">
        <form onSubmit={handleSubmit} className="topic-form-card">
          <div className="form-item">
            <label htmlFor="topic-category">เลือกห้องพูดคุย</label>
            <select
              id="topic-category"
              value={categoryId}
              onChange={(e) => setCategoryId(Number(e.target.value))}
              className="form-select"
            >
              {categories.map((cat) => (
                <option key={cat.id} value={cat.id}>
                  {cat.name}
                </option>
              ))}
            </select>
          </div>

          <div className="form-item">
            <label htmlFor="topic-title">หัวข้อกระทู้</label>
            <input
              id="topic-title"
              type="text"
              placeholder="ระบุหัวข้อกระทู้ให้กระชับและชัดเจน..."
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              maxLength={200}
              className="form-input"
              required
            />
            <span className="char-count">{title.length} / 200</span>
          </div>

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

          <div className="form-item">
            <label htmlFor="topic-images">แนบรูปภาพประกอบ (เลือกได้หลายรูป, ไม่เกินไฟล์ละ 5MB)</label>
            <input
              id="topic-images"
              type="file"
              accept="image/*"
              multiple
              onChange={handleFileChange}
              className="form-input"
            />
            {selectedFiles.length > 0 && (
              <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap', marginTop: '8px' }}>
                {selectedFiles.map((file, idx) => (
                  <img
                    key={idx}
                    src={URL.createObjectURL(file)}
                    alt="preview"
                    style={{ width: '90px', height: '90px', objectFit: 'cover', borderRadius: '8px', border: '1px solid #cbd5e1' }}
                  />
                ))}
              </div>
            )}
          </div>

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

          <div className="form-actions">
            <button type="button" onClick={onBack} className="btn-cancel" disabled={submitting}>
              ยกเลิก
            </button>
            <button type="submit" className="btn-submit-topic" disabled={submitting}>
              {submitting ? 'กำลังเผยแพร่...' : 'เผยแพร่กระทู้'}
            </button>
          </div>
        </form>
      </main>
    </div>
  );
};