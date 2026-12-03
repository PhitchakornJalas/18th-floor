export const API_BASE_URL = 'http://localhost:5068';

export interface UserSession {
  id: number;
  username: string;
  displayName: string;
}

export interface CategoryItem {
  id: number;
  name: string;
  slug: string;
  coverImageUrl: string | null;
  topicCount: number;
}

export interface TagItem {
  id: number;
  name: string;
  topicCount: number;
}

export interface ReactionTypeItem {
  id: number;
  code: string;
  label: string;
  emoji: string;
}

export interface ReactionSummary {
  reactionTypeId: number;
  code: string;
  emoji: string;
  count: number;
}

export interface ImageItem {
  id: number;
  fileUrl: string;
  sortOrder: number;
}

export interface TopicListItem {
  id: number;
  title: string;
  contentPreview: string;
  views: number;
  createdAt: string;
  updatedAt: string | null;
  categoryName: string;
  categorySlug: string;
  authorId: number;
  authorDisplayName: string;
  thumbnailUrl: string | null;
  tags: string[];
  commentCount: number;
  reactionCount: number;
}

export interface CommentNode {
  id: number;
  content: string;
  createdAt: string;
  updatedAt: string | null;
  authorId: number;
  authorDisplayName: string;
  parentCommentId: number | null;
  images: ImageItem[];
  reactions: ReactionSummary[];
  currentUserReactionTypeId: number | null;
  replies: CommentNode[];
}

export interface TopicDetail {
  id: number;
  title: string;
  content: string;
  views: number;
  createdAt: string;
  updatedAt: string | null;
  categoryId: number;
  categoryName: string;
  categorySlug: string;
  authorId: number;
  authorDisplayName: string;
  tags: string[];
  images: ImageItem[];
  reactions: ReactionSummary[];
  currentUserReactionTypeId: number | null;
  comments: CommentNode[];
}

// แปลง Relative Path (/uploads/...) เป็น URL เต็มสำหรับแสดงรูป
export function resolveImageUrl(url: string | null | undefined): string {
  if (!url) return '';
  if (url.startsWith('http://') || url.startsWith('https://')) return url;
  return `${API_BASE_URL}${url}`;
}

// แปลงวันที่เป็นรูปแบบไทยอ่านง่าย
export function formatThaiDate(dateStr: string): string {
  const date = new Date(dateStr);
  return date.toLocaleString('th-TH', {
    day: 'numeric',
    month: 'short',
    year: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
  });
}

// ฟังก์ชันช่วยอัปโหลดรูปภาพหลายไฟล์ไปยัง /api/images/upload-multiple
export async function uploadImages(files: File[]): Promise<{ id: number; fileName: string; fileUrl: string }[]> {
  if (files.length === 0) return [];
  const formData = new FormData();
  files.forEach((file) => formData.append('files', file));

  const res = await fetch(`${API_BASE_URL}/api/images/upload-multiple`, {
    method: 'POST',
    body: formData,
  });

  if (!res.ok) {
    const err = await res.json().catch(() => ({ message: 'อัปโหลดรูปภาพไม่สำเร็จ' }));
    throw new Error(err.message || 'อัปโหลดรูปภาพไม่สำเร็จ');
  }

  return res.json();
}