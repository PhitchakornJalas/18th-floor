import React, { useEffect, useState } from 'react';
import './TopicDetailPage.css';
import {
  API_BASE_URL,
  type CategoryItem,
  type CommentNode,
  type ReactionTypeItem,
  type TopicDetail,
  type UserSession,
  formatThaiDate,
  resolveImageUrl,
  uploadImages,
} from '../api';

interface TopicDetailPageProps {
  topicId: number;
  currentUser: UserSession;
  onBack: () => void;
}

export const TopicDetailPage: React.FC<TopicDetailPageProps> = ({
  topicId,
  currentUser,
  onBack,
}) => {
  const [topic, setTopic] = useState<TopicDetail | null>(null);
  const [reactionTypes, setReactionTypes] = useState<ReactionTypeItem[]>([]);
  const [categories, setCategories] = useState<CategoryItem[]>([]);
  const [loading, setLoading] = useState(true);

  // State สำหรับแก้ไขกระทู้
  const [isEditingTopic, setIsEditingTopic] = useState(false);
  const [editTitle, setEditTitle] = useState('');
  const [editContent, setEditContent] = useState('');
  const [editCategoryId, setEditCategoryId] = useState(1);
  const [editTags, setEditTags] = useState('');
  const [keepImageIds, setKeepImageIds] = useState<number[]>([]);
  const [newTopicFiles, setNewTopicFiles] = useState<File[]>([]);

  // State สำหรับคอมเมนต์ใหม่ / ตอบกลับ
  const [newComment, setNewComment] = useState('');
  const [commentFiles, setCommentFiles] = useState<File[]>([]);
  const [replyingTo, setReplyingTo] = useState<{ id: number; author: string } | null>(null);

  // State สำหรับแก้ไขคอมเมนต์
  const [editingCommentId, setEditingCommentId] = useState<number | null>(null);
  const [editCommentContent, setEditCommentContent] = useState('');
  const [editCommentKeepImageIds, setEditCommentKeepImageIds] = useState<number[]>([]);
  const [editCommentNewFiles, setEditCommentNewFiles] = useState<File[]>([]);

  const loadTopicDetail = async () => {
    try {
      const [topicRes, typesRes, catsRes] = await Promise.all([
        fetch(`${API_BASE_URL}/api/topics/${topicId}?userId=${currentUser.id}`),
        fetch(`${API_BASE_URL}/api/topics/reaction-types`),
        fetch(`${API_BASE_URL}/api/categories`),
      ]);
      if (topicRes.ok) {
        const data: TopicDetail = await topicRes.json();
        setTopic(data);
      }
      if (typesRes.ok) setReactionTypes(await typesRes.json());
      if (catsRes.ok) setCategories(await catsRes.json());
    } catch (err) {
      console.error('โหลดรายละเอียดกระทู้ไม่สำเร็จ:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadTopicDetail();
  }, [topicId]);

  // กดรีแอคชันกระทู้
  const handleTopicReact = async (reactionTypeId: number) => {
    if (!topic) return;
    const res = await fetch(`${API_BASE_URL}/api/topics/${topic.id}/react`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ userId: currentUser.id, reactionTypeId }),
    });
    if (res.ok) {
      const data = await res.json();
      setTopic({
        ...topic,
        reactions: data.reactions,
        currentUserReactionTypeId: data.currentUserReactionTypeId,
      });
    }
  };

  // เริ่มแก้ไขกระทู้
  const startEditTopic = () => {
    if (!topic) return;
    setEditTitle(topic.title);
    setEditContent(topic.content);
    setEditCategoryId(topic.categoryId);
    setEditTags(topic.tags.join(', '));
    setKeepImageIds(topic.images.map((i) => i.id));
    setNewTopicFiles([]);
    setIsEditingTopic(true);
  };

  // บันทึกแก้ไขกระทู้
  const handleUpdateTopic = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!topic) return;
    try {
      const uploaded = await uploadImages(newTopicFiles);
      const finalImageIds = [...keepImageIds, ...uploaded.map((u) => u.id)];
      const tagList = editTags.split(',').map((t) => t.trim()).filter(Boolean);

      const res = await fetch(`${API_BASE_URL}/api/topics/${topic.id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          userId: currentUser.id,
          title: editTitle,
          content: editContent,
          categoryId: editCategoryId,
          tags: tagList,
          imageIds: finalImageIds,
        }),
      });

      if (!res.ok) throw new Error('แก้ไขกระทู้ไม่สำเร็จ');
      setIsEditingTopic(false);
      setNewTopicFiles([]);
      await loadTopicDetail();
    } catch (err: any) {
      alert(err.message);
    }
  };

  // ลบกระทู้
  const handleDeleteTopic = async () => {
    if (!topic || !window.confirm('ยืนยันการลบกระทู้นี้? (ความคิดเห็นทั้งหมดจะถูกลบด้วย)')) return;
    const res = await fetch(`${API_BASE_URL}/api/topics/${topic.id}?userId=${currentUser.id}`, {
      method: 'DELETE',
    });
    if (res.ok) {
      onBack();
    } else {
      alert('ไม่สามารถลบกระทู้ได้');
    }
  };

  // ส่งคอมเมนต์ใหม่ / ตอบกลับ
  const handleAddComment = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!topic || !newComment.trim()) return;

    try {
      const uploaded = await uploadImages(commentFiles);
      const res = await fetch(`${API_BASE_URL}/api/comments`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          content: newComment,
          topicId: topic.id,
          authorId: currentUser.id,
          parentCommentId: replyingTo ? replyingTo.id : null,
          imageIds: uploaded.map((u) => u.id),
        }),
      });

      if (!res.ok) throw new Error('ส่งความคิดเห็นไม่สำเร็จ');
      setNewComment('');
      setCommentFiles([]);
      setReplyingTo(null);
      await loadTopicDetail();
    } catch (err: any) {
      alert(err.message);
    }
  };

  // กดรีแอคชันคอมเมนต์
  const handleCommentReact = async (commentId: number, reactionTypeId: number) => {
    const res = await fetch(`${API_BASE_URL}/api/comments/${commentId}/react`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ userId: currentUser.id, reactionTypeId }),
    });
    if (res.ok) {
      await loadTopicDetail();
    }
  };

  // บันทึกแก้ไขคอมเมนต์ (รองรับเก็บรูปเดิม + ลบรูปเดิม + อัปโหลดรูปใหม่)
  const handleUpdateComment = async (commentId: number) => {
    if (!editCommentContent.trim()) return;
    try {
      const uploaded = await uploadImages(editCommentNewFiles);
      const finalImageIds = [...editCommentKeepImageIds, ...uploaded.map((u) => u.id)];

      const res = await fetch(`${API_BASE_URL}/api/comments/${commentId}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          userId: currentUser.id,
          content: editCommentContent,
          imageIds: finalImageIds,
        }),
      });

      if (!res.ok) throw new Error('แก้ไขความคิดเห็นไม่สำเร็จ');
      setEditingCommentId(null);
      setEditCommentNewFiles([]);
      await loadTopicDetail();
    } catch (err: any) {
      alert(err.message);
    }
  };

  // ลบคอมเมนต์
  const handleDeleteComment = async (commentId: number) => {
    if (!window.confirm('ยืนยันการลบความคิดเห็นนี้?')) return;
    const res = await fetch(`${API_BASE_URL}/api/comments/${commentId}?userId=${currentUser.id}`, {
      method: 'DELETE',
    });
    if (res.ok) {
      await loadTopicDetail();
    }
  };

  // ฟังก์ชันวาดคอมเมนต์แบบ Recursive (รองรับตอบกลับซ้อนชั้น)
  const renderCommentNode = (c: CommentNode, depth = 0) => (
    <div
      key={c.id}
      style={{
        marginLeft: depth > 0 ? '36px' : '0',
        borderLeft: depth > 0 ? '2px solid #e2e8f0' : 'none',
        paddingLeft: depth > 0 ? '14px' : '0',
      }}
    >
      <div className="comment-item">
        <div className="comment-avatar">{c.authorDisplayName.charAt(0).toUpperCase()}</div>
        <div className="comment-body">
          <div className="comment-meta">
            <span className="comment-author">{c.authorDisplayName}</span>
            <div style={{ display: 'flex', gap: '10px', alignItems: 'center' }}>
              <span className="comment-time">
                {formatThaiDate(c.createdAt)}
                {c.updatedAt && ` • แก้ไขล่าสุด ${formatThaiDate(c.updatedAt)}`}
              </span>
              {c.authorId === currentUser.id && editingCommentId !== c.id && (
                <>
                  <button
                    type="button"
                    onClick={() => {
                      setEditingCommentId(c.id);
                      setEditCommentContent(c.content);
                      setEditCommentKeepImageIds(c.images.map((i) => i.id));
                      setEditCommentNewFiles([]);
                    }}
                    style={{ fontSize: '12px', color: '#0284c7', background: 'none', border: 'none', cursor: 'pointer' }}
                  >
                    แก้ไข
                  </button>
                  <button
                    type="button"
                    onClick={() => handleDeleteComment(c.id)}
                    style={{ fontSize: '12px', color: '#dc2626', background: 'none', border: 'none', cursor: 'pointer' }}
                  >
                    ลบ
                  </button>
                </>
              )}
            </div>
          </div>

          {editingCommentId === c.id ? (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
              <textarea
                className="comment-textarea"
                rows={3}
                value={editCommentContent}
                onChange={(e) => setEditCommentContent(e.target.value)}
              />

              {/* จัดการรูปเดิมของคอมเมนต์ (คลิกเพื่อนำออก/เก็บไว้) */}
              {c.images.length > 0 && (
                <div>
                  <span style={{ fontSize: '12px', color: '#475569' }}>รูปภาพเดิม (คลิกเพื่อนำออก):</span>
                  <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap', marginTop: '4px' }}>
                    {c.images.map((img) => {
                      const kept = editCommentKeepImageIds.includes(img.id);
                      return (
                        <div
                          key={img.id}
                          onClick={() =>
                            setEditCommentKeepImageIds(
                              kept
                                ? editCommentKeepImageIds.filter((id) => id !== img.id)
                                : [...editCommentKeepImageIds, img.id]
                            )
                          }
                          style={{
                            cursor: 'pointer',
                            opacity: kept ? 1 : 0.35,
                            border: kept ? '2px solid #16a34a' : '2px dashed #dc2626',
                            borderRadius: '8px',
                          }}
                        >
                          <img
                            src={resolveImageUrl(img.fileUrl)}
                            alt=""
                            style={{ width: '72px', height: '72px', objectFit: 'cover', borderRadius: '6px', display: 'block' }}
                          />
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}

              {/* อัปโหลดรูปใหม่เพิ่มในคอมเมนต์ */}
              <div>
                <span style={{ fontSize: '12px', color: '#475569' }}>เพิ่มรูปใหม่: </span>
                <input
                  type="file"
                  accept="image/*"
                  multiple
                  onChange={(e) => e.target.files && setEditCommentNewFiles(Array.from(e.target.files))}
                  style={{ fontSize: '12px' }}
                />
                {editCommentNewFiles.length > 0 && (
                  <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap', marginTop: '6px' }}>
                    {editCommentNewFiles.map((file, idx) => (
                      <img
                        key={idx}
                        src={URL.createObjectURL(file)}
                        alt="preview"
                        style={{ width: '72px', height: '72px', objectFit: 'cover', borderRadius: '6px', border: '1px solid #cbd5e1' }}
                      />
                    ))}
                  </div>
                )}
              </div>

              <div style={{ display: 'flex', gap: '8px', justifyContent: 'flex-end' }}>
                <button
                  type="button"
                  className="btn-cancel"
                  onClick={() => {
                    setEditingCommentId(null);
                    setEditCommentNewFiles([]);
                  }}
                >
                  ยกเลิก
                </button>
                <button type="button" className="btn-submit-comment" onClick={() => handleUpdateComment(c.id)}>
                  บันทึกการแก้ไข
                </button>
              </div>
            </div>
          ) : (
            <>
              <p className="comment-text">{c.content}</p>
              {c.images.length > 0 && (
                <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap', marginTop: '6px' }}>
                  {c.images.map((img) => (
                    <img
                      key={img.id}
                      src={resolveImageUrl(img.fileUrl)}
                      alt="comment attachment"
                      style={{ maxWidth: '220px', maxHeight: '180px', borderRadius: '8px', objectFit: 'cover' }}
                    />
                  ))}
                </div>
              )}
            </>
          )}

          {/* แถบ Reaction & ตอบกลับของคอมเมนต์ */}
          <div className="comment-footer" style={{ display: 'flex', gap: '8px', flexWrap: 'wrap', alignItems: 'center' }}>
            {reactionTypes.map((rt) => {
              const count = c.reactions.find((r) => r.reactionTypeId === rt.id)?.count || 0;
              const isSelected = c.currentUserReactionTypeId === rt.id;
              return (
                <button
                  key={rt.id}
                  type="button"
                  onClick={() => handleCommentReact(c.id, rt.id)}
                  style={{
                    padding: '2px 8px',
                    borderRadius: '12px',
                    fontSize: '12px',
                    cursor: 'pointer',
                    border: isSelected ? '1px solid #d00000' : '1px solid #e2e8f0',
                    backgroundColor: isSelected ? '#fef2f2' : '#f8fafc',
                  }}
                >
                  {rt.emoji} {count > 0 ? count : ''}
                </button>
              );
            })}

            <button
              type="button"
              onClick={() => {
                setReplyingTo({ id: c.id, author: c.authorDisplayName });
                document.getElementById('comment-box')?.scrollIntoView({ behavior: 'smooth' });
              }}
              style={{ fontSize: '12px', color: '#475569', background: 'none', border: 'none', cursor: 'pointer', marginLeft: '6px', fontWeight: 600 }}
            >
              ↩ ตอบกลับ
            </button>
          </div>
        </div>
      </div>

      {/* วาดคอมเมนต์ตอบกลับย่อย */}
      {c.replies.map((reply) => renderCommentNode(reply, depth + 1))}
    </div>
  );

  if (loading) {
    return <div style={{ color: '#ffffff', textAlign: 'center', paddingTop: '80px' }}>กำลังโหลดเนื้อหากระทู้...</div>;
  }

  if (!topic) {
    return (
      <div style={{ color: '#ffffff', textAlign: 'center', paddingTop: '80px' }}>
        <p>ไม่พบกระทู้นี้</p>
        <button type="button" onClick={onBack} className="btn-back">← กลับหน้าหลัก</button>
      </div>
    );
  }

  return (
    <div className="topic-detail-layout">
      <header className="detail-header">
        <div className="detail-header-inner">
          <button type="button" onClick={onBack} className="btn-back">
            ← กลับหน้าหลัก
          </button>
          <span className="detail-header-badge">{topic.categoryName}</span>
          <div style={{ width: '80px' }} />
        </div>
      </header>

      <main className="detail-container">
        {/* ตัวกระทู้หลัก */}
        <article className="panel-card topic-main-card">
          {isEditingTopic ? (
            <form onSubmit={handleUpdateTopic} style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
              <h3 className="section-title">แก้ไขกระทู้</h3>
              <select
                value={editCategoryId}
                onChange={(e) => setEditCategoryId(Number(e.target.value))}
                className="form-select"
              >
                {categories.map((cat) => (
                  <option key={cat.id} value={cat.id}>{cat.name}</option>
                ))}
              </select>
              <input
                type="text"
                value={editTitle}
                onChange={(e) => setEditTitle(e.target.value)}
                className="form-input"
                required
              />
              <textarea
                rows={7}
                value={editContent}
                onChange={(e) => setEditContent(e.target.value)}
                className="form-textarea"
                required
              />
              <input
                type="text"
                placeholder="แท็ก คั่นด้วยจุลภาค ,"
                value={editTags}
                onChange={(e) => setEditTags(e.target.value)}
                className="form-input"
              />

              {/* จัดการรูปเดิม */}
              {topic.images.length > 0 && (
                <div>
                  <span style={{ fontSize: '13px', color: '#475569' }}>รูปภาพเดิม (คลิกเพื่อนำออก):</span>
                  <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap', marginTop: '6px' }}>
                    {topic.images.map((img) => {
                      const kept = keepImageIds.includes(img.id);
                      return (
                        <div
                          key={img.id}
                          onClick={() =>
                            setKeepImageIds(kept ? keepImageIds.filter((id) => id !== img.id) : [...keepImageIds, img.id])
                          }
                          style={{
                            position: 'relative',
                            cursor: 'pointer',
                            opacity: kept ? 1 : 0.35,
                            border: kept ? '2px solid #16a34a' : '2px dashed #dc2626',
                            borderRadius: '8px',
                          }}
                        >
                          <img
                            src={resolveImageUrl(img.fileUrl)}
                            alt=""
                            style={{ width: '80px', height: '80px', objectFit: 'cover', borderRadius: '6px', display: 'block' }}
                          />
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}

              <div>
                <span style={{ fontSize: '13px', color: '#475569' }}>เพิ่มรูปใหม่:</span>
                <input
                  type="file"
                  accept="image/*"
                  multiple
                  onChange={(e) => e.target.files && setNewTopicFiles(Array.from(e.target.files))}
                  className="form-input"
                />
                {newTopicFiles.length > 0 && (
                  <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap', marginTop: '8px' }}>
                    {newTopicFiles.map((file, idx) => (
                      <img
                        key={idx}
                        src={URL.createObjectURL(file)}
                        alt="preview"
                        style={{ width: '80px', height: '80px', objectFit: 'cover', borderRadius: '6px', border: '1px solid #cbd5e1' }}
                      />
                    ))}
                  </div>
                )}
              </div>

              <div style={{ display: 'flex', gap: '10px', justifyContent: 'flex-end' }}>
                <button
                  type="button"
                  className="btn-cancel"
                  onClick={() => {
                    setIsEditingTopic(false);
                    setNewTopicFiles([]);
                  }}
                >
                  ยกเลิก
                </button>
                <button type="submit" className="btn-submit-topic">บันทึกการแก้ไข</button>
              </div>
            </form>
          ) : (
            <>
              <div className="topic-header-section">
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <span className="badge-category">{topic.categoryName}</span>
                  {topic.authorId === currentUser.id && (
                    <div style={{ display: 'flex', gap: '8px' }}>
                      <button
                        type="button"
                        onClick={startEditTopic}
                        style={{ padding: '4px 10px', fontSize: '12px', borderRadius: '6px', border: '1px solid #cbd5e1', background: '#fff', cursor: 'pointer' }}
                      >
                        ✏️ แก้ไขกระทู้
                      </button>
                      <button
                        type="button"
                        onClick={handleDeleteTopic}
                        style={{ padding: '4px 10px', fontSize: '12px', borderRadius: '6px', border: '1px solid #fecaca', background: '#fef2f2', color: '#dc2626', cursor: 'pointer' }}
                      >
                        🗑️ ลบกระทู้
                      </button>
                    </div>
                  )}
                </div>

                <h1 className="main-title">{topic.title}</h1>

                <div className="author-bar">
                  <div className="author-avatar">{topic.authorDisplayName.charAt(0).toUpperCase()}</div>
                  <div className="author-info">
                    <span className="author-name">{topic.authorDisplayName}</span>
                    <span className="post-date">
                      โพสต์เมื่อ {formatThaiDate(topic.createdAt)}
                      {topic.updatedAt && ` • แก้ไขล่าสุด ${formatThaiDate(topic.updatedAt)}`}
                    </span>
                  </div>
                </div>
              </div>

              <div className="topic-body-content">
                {topic.content.split('\n').map((paragraph, index) => (
                  <p key={index}>{paragraph}</p>
                ))}
              </div>

              {/* รูปภาพประกอบกระทู้ */}
              {topic.images.length > 0 && (
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '12px', marginBottom: '20px' }}>
                  {topic.images.map((img) => (
                    <a key={img.id} href={resolveImageUrl(img.fileUrl)} target="_blank" rel="noreferrer">
                      <img
                        src={resolveImageUrl(img.fileUrl)}
                        alt="topic attachment"
                        style={{ width: '100%', maxHeight: '360px', objectFit: 'cover', borderRadius: '10px', border: '1px solid #e2e8f0' }}
                      />
                    </a>
                  ))}
                </div>
              )}

              {/* Tags */}
              {topic.tags.length > 0 && (
                <div className="topic-tags">
                  {topic.tags.map((tag) => (
                    <span key={tag} className="tag-pill">#{tag}</span>
                  ))}
                </div>
              )}

              {/* แถบ Reaction หลายอารมณ์ & ยอดเข้าชม */}
              <div className="topic-footer-bar" style={{ flexWrap: 'wrap', gap: '10px' }}>
                <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
                  {reactionTypes.map((rt) => {
                    const count = topic.reactions.find((r) => r.reactionTypeId === rt.id)?.count || 0;
                    const isSelected = topic.currentUserReactionTypeId === rt.id;
                    return (
                      <button
                        key={rt.id}
                        type="button"
                        className={`btn-like ${isSelected ? 'active' : ''}`}
                        onClick={() => handleTopicReact(rt.id)}
                        title={rt.label}
                      >
                        {rt.emoji} {rt.label} ({count})
                      </button>
                    );
                  })}
                </div>
                <span className="view-stat">👁️ เข้าชม {topic.views} ครั้ง</span>
              </div>
            </>
          )}
        </article>

        {/* กล่องเขียน Comment */}
        <section id="comment-box" className="panel-card comment-input-card">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '10px' }}>
            <h3 className="section-title" style={{ margin: 0 }}>
              {replyingTo ? `กำลังตอบกลับคุณ ${replyingTo.author}` : 'แสดงความคิดเห็น'}
            </h3>
            {replyingTo && (
              <button
                type="button"
                onClick={() => setReplyingTo(null)}
                style={{ fontSize: '12px', color: '#dc2626', background: 'none', border: 'none', cursor: 'pointer' }}
              >
                ✕ ยกเลิกการตอบกลับ
              </button>
            )}
          </div>

          <form onSubmit={handleAddComment}>
            <textarea
              className="comment-textarea"
              placeholder="ร่วมแสดงความคิดเห็น แลกเปลี่ยน หรือตอบคำถามในกระทู้นี้..."
              rows={4}
              value={newComment}
              onChange={(e) => setNewComment(e.target.value)}
              required
            />
            <div style={{ marginTop: '10px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '10px' }}>
              <input
                type="file"
                accept="image/*"
                multiple
                onChange={(e) => e.target.files && setCommentFiles(Array.from(e.target.files))}
                style={{ fontSize: '13px' }}
              />
              <button type="submit" className="btn-submit-comment">
                {replyingTo ? 'ส่งคำตอบกลับ' : 'ส่งความคิดเห็น'}
              </button>
            </div>
          </form>
        </section>

        {/* รายการความคิดเห็น */}
        <section className="panel-card comments-list-card">
          <h3 className="section-title">ความคิดเห็น ({topic.comments.length})</h3>

          {topic.comments.length === 0 ? (
            <p style={{ color: '#94a3b8', fontSize: '14px', textAlign: 'center', padding: '16px 0' }}>
              ยังไม่มีความคิดเห็น เป็นคนแรกที่เริ่มพูดคุยได้เลย!
            </p>
          ) : (
            <div className="comments-feed">
              {topic.comments.map((c) => renderCommentNode(c))}
            </div>
          )}
        </section>
      </main>
    </div>
  );
};