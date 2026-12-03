import React, { useEffect, useState } from 'react';
import './DashboardPage.css';
import {
  API_BASE_URL,
  type CategoryItem,
  type TagItem,
  type TopicListItem,
  type UserSession,
  formatThaiDate,
  resolveImageUrl,
} from '../api';

interface DashboardPageProps {
  currentUser: UserSession;
  onLogout: () => void;
  onCreateTopic: () => void;
  onSelectTopic: (topicId: number) => void;
}

export const DashboardPage: React.FC<DashboardPageProps> = ({
  currentUser,
  onLogout,
  onCreateTopic,
  onSelectTopic,
}) => {
  const [categories, setCategories] = useState<CategoryItem[]>([]);
  const [tags, setTags] = useState<TagItem[]>([]);
  const [topics, setTopics] = useState<TopicListItem[]>([]);

  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [selectedTag, setSelectedTag] = useState<string>('');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [sortBy, setSortBy] = useState<'latest' | 'popular'>('latest');
  const [loading, setLoading] = useState<boolean>(true);

  // โหลด Categories และ Tags ครั้งแรก
  useEffect(() => {
    Promise.all([
      fetch(`${API_BASE_URL}/api/categories`).then((r) => r.json()),
      fetch(`${API_BASE_URL}/api/topics/tags`).then((r) => r.json()),
    ])
      .then(([catsData, tagsData]) => {
        setCategories(catsData);
        setTags(tagsData);
      })
      .catch((err) => console.error('โหลดข้อมูลเริ่มต้นไม่สำเร็จ:', err));
  }, []);

  // โหลดรายการกระทู้ทุกครั้งที่เปลี่ยนตัวกรอง
  const fetchTopics = async () => {
    setLoading(true);
    try {
      const params = new URLSearchParams();
      if (selectedCategory !== 'all') params.append('category', selectedCategory);
      if (selectedTag) params.append('tag', selectedTag);
      if (searchQuery.trim()) params.append('search', searchQuery.trim());
      params.append('sort', sortBy);

      const res = await fetch(`${API_BASE_URL}/api/topics?${params.toString()}`);
      const data = await res.json();
      setTopics(data);
    } catch (err) {
      console.error('โหลดกระทู้ไม่สำเร็จ:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTopics();
  }, [selectedCategory, selectedTag, sortBy]);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    fetchTopics();
  };

  const activeCategoryObj = categories.find((c) => c.slug === selectedCategory);
  const totalTopicsCount = categories.reduce((sum, c) => sum + c.topicCount, 0);

  return (
    <div className="webboard-layout">
      <header className="webboard-header">
        <div className="header-inner">
          <div className="logo-area" style={{ cursor: 'pointer' }} onClick={() => { setSelectedCategory('all'); setSelectedTag(''); setSearchQuery(''); }}>
            <span className="logo-badge">🏢</span>
            <h2>18th-floor</h2>
          </div>
          <div className="user-nav">
            <span className="user-tag">👤 {currentUser.displayName}</span>
            <button onClick={onLogout} className="btn-logout">
              ออกจากระบบ
            </button>
          </div>
        </div>
      </header>

      <main className="webboard-container">
        {/* แถบค้นหา และ ปุ่มสร้างกระทู้ */}
        <section className="action-bar">
          <form className="search-box" onSubmit={handleSearchSubmit}>
            <input
              type="text"
              placeholder="ค้นหากระทู้, คำค้นหา, หรือ #แท็ก..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
            <button type="submit" className="btn-search">ค้นหา</button>
          </form>
          <button type="button" className="btn-create-topic" onClick={onCreateTopic}>
            + ตั้งกระทู้ใหม่
          </button>
        </section>

        {/* แถบประกาศข่าวสาร */}
        <section className="announcement-banner">
          <div className="announcement-tag">📢 ประกาศ</div>
          <div className="announcement-text">
            ยินดีต้อนรับสู่ 18th-floor! พื้นที่เปิดกว้างสำหรับพูดคุยและแลกเปลี่ยนความรู้
          </div>
        </section>

        <div className="content-grid">
          {/* ฝั่งซ้าย: ห้องพูดคุย + แท็กยอดนิยม */}
          <aside className="sidebar-categories" style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
            <div className="panel-card">
              <h3 className="panel-title">ห้องพูดคุย</h3>
              <ul className="category-list">
                <li
                  className={`category-item ${selectedCategory === 'all' ? 'active' : ''}`}
                  onClick={() => setSelectedCategory('all')}
                >
                  <span>ทั้งหมด</span>
                  <span className="item-count">{totalTopicsCount}</span>
                </li>
                {categories.map((cat) => (
                  <li
                    key={cat.id}
                    className={`category-item ${selectedCategory === cat.slug ? 'active' : ''}`}
                    onClick={() => setSelectedCategory(cat.slug)}
                  >
                    <span>{cat.name}</span>
                    <span className="item-count">{cat.topicCount}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* คลังป้ายกำกับยอดนิยม */}
            {tags.length > 0 && (
              <div className="panel-card">
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '12px' }}>
                  <h3 className="panel-title" style={{ margin: 0, border: 'none', padding: 0 }}># แท็กยอดนิยม</h3>
                  {selectedTag && (
                    <button
                      type="button"
                      onClick={() => setSelectedTag('')}
                      style={{ fontSize: '12px', color: '#dc2626', background: 'none', border: 'none', cursor: 'pointer' }}
                    >
                      ล้างตัวกรอง
                    </button>
                  )}
                </div>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
                  {tags.map((t) => (
                    <button
                      key={t.id}
                      type="button"
                      onClick={() => setSelectedTag(selectedTag === t.name ? '' : t.name)}
                      style={{
                        fontSize: '12px',
                        padding: '4px 10px',
                        borderRadius: '16px',
                        border: selectedTag === t.name ? '1px solid #d00000' : '1px solid #e2e8f0',
                        backgroundColor: selectedTag === t.name ? '#fef2f2' : '#f8fafc',
                        color: selectedTag === t.name ? '#d00000' : '#475569',
                        cursor: 'pointer',
                        fontWeight: selectedTag === t.name ? 700 : 500,
                      }}
                    >
                      #{t.name} ({t.topicCount})
                    </button>
                  ))}
                </div>
              </div>
            )}
          </aside>

          {/* ฝั่งขวา: ปกห้อง (ถ้าเลือกห้อง) + รายการกระทู้ */}
          <section className="posts-section">
            {/* แบนเนอร์รูปปกห้องพูดคุย */}
            {activeCategoryObj && (
              <div
                className="panel-card"
                style={{
                  padding: 0,
                  overflow: 'hidden',
                  position: 'relative',
                  minHeight: '140px',
                  display: 'flex',
                  alignItems: 'flex-end',
                  backgroundColor: '#1e293b',
                }}
              >
                {activeCategoryObj.coverImageUrl && (
                  <img
                    src={resolveImageUrl(activeCategoryObj.coverImageUrl)}
                    alt={activeCategoryObj.name}
                    style={{
                      position: 'absolute',
                      inset: 0,
                      width: '100%',
                      height: '100%',
                      objectFit: 'cover',
                      opacity: 0.55,
                    }}
                  />
                )}
                <div style={{ position: 'relative', zIndex: 1, padding: '20px', color: '#ffffff', width: '100%', background: 'linear-gradient(transparent, rgba(0,0,0,0.75))' }}>
                  <h2 style={{ margin: 0, fontSize: '22px' }}>ห้อง {activeCategoryObj.name}</h2>
                  <p style={{ margin: '4px 0 0', fontSize: '13px', color: '#e2e8f0' }}>
                    ทั้งหมด {activeCategoryObj.topicCount} กระทู้ในห้องนี้
                  </p>
                </div>
              </div>
            )}

            {/* รายการกระทู้ */}
            <div className="panel-card">
              <div className="posts-header">
                <h3 className="panel-title">
                  {selectedTag ? `กระทู้ที่มีแท็ก #${selectedTag}` : activeCategoryObj ? `กระทู้ในห้อง ${activeCategoryObj.name}` : 'กระทู้ทั้งหมด'}
                </h3>
                <div style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
                  <span className="filter-label">เรียงตาม:</span>
                  <select
                    value={sortBy}
                    onChange={(e) => setSortBy(e.target.value as 'latest' | 'popular')}
                    style={{ padding: '4px 8px', borderRadius: '6px', border: '1px solid #cbd5e1', fontSize: '13px' }}
                  >
                    <option value="latest">ล่าสุด</option>
                    <option value="popular">ยอดเข้าชมสูงสุด</option>
                  </select>
                </div>
              </div>

              {loading ? (
                <p style={{ textAlign: 'center', color: '#64748b', padding: '24px 0' }}>กำลังโหลดกระทู้...</p>
              ) : topics.length === 0 ? (
                <p style={{ textAlign: 'center', color: '#64748b', padding: '24px 0' }}>ไม่พบกระทู้ที่ตรงกับเงื่อนไข</p>
              ) : (
                <div className="post-feed">
                  {topics.map((post) => (
                    <article key={post.id} className="post-row" onClick={() => onSelectTopic(post.id)}>
                      <div className="post-avatar">
                        {post.authorDisplayName.charAt(0).toUpperCase()}
                      </div>
                      <div className="post-details">
                        <div className="post-topic-header">
                          <span className="badge-category">{post.categoryName}</span>
                          <h4 className="post-title">{post.title}</h4>
                        </div>
                        <p style={{ fontSize: '13px', color: '#64748b', margin: '2px 0' }}>
                          {post.contentPreview}
                        </p>
                        {post.tags.length > 0 && (
                          <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap', margin: '2px 0' }}>
                            {post.tags.map((tag) => (
                              <span key={tag} style={{ fontSize: '11px', color: '#ea580c', backgroundColor: '#fff7ed', padding: '1px 7px', borderRadius: '10px' }}>
                                #{tag}
                              </span>
                            ))}
                          </div>
                        )}
                        <div className="post-meta">
                          <span>โดย: <b>{post.authorDisplayName}</b></span>
                          <span>• {formatThaiDate(post.createdAt)}</span>
                          {post.updatedAt && <span>(แก้ไขแล้ว)</span>}
                          <span>👁️ {post.views}</span>
                          <span>😊 {post.reactionCount}</span>
                          <span>💬 {post.commentCount}</span>
                        </div>
                      </div>
                      {post.thumbnailUrl && (
                        <img
                          src={resolveImageUrl(post.thumbnailUrl)}
                          alt="thumbnail"
                          style={{ width: '84px', height: '68px', objectFit: 'cover', borderRadius: '8px', flexShrink: 0 }}
                        />
                      )}
                    </article>
                  ))}
                </div>
              )}
            </div>
          </section>
        </div>
      </main>
    </div>
  );
};