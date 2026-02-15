export type BoardRole = 'admin' | 'editor' | 'viewer';

export interface User {
  id: string;
  name: string;
  email: string;
}

export interface Board {
  _id: string;
  name: string;
  createdBy: User | string;
  role?: BoardRole;
  createdAt: string;
  updatedAt: string;
}

export interface List {
  _id: string;
  title: string;
  board: string;
  order: number;
  createdAt: string;
  updatedAt: string;
}

export interface Attachment {
  name: string;
  mimeType: string;
  size: number;
  data: string;  // Base64 encoded
  uploadedAt: string;
}

export interface Card {
  _id: string;
  title: string;
  description?: string;
  list: string | List;
  order: number;
  dueDate?: string | null;
  labels: string[];
  attachments: Attachment[];
  createdBy: User | string;
  createdAt: string;
  updatedAt: string;
}

export interface Comment {
  _id: string;
  card: string;
  user: User | string;
  text: string;
  createdAt: string;
}

export interface Activity {
  _id: string;
  card: string;
  user: User | string;
  action: string;
  details?: string;
  createdAt: string;
}

export interface BoardMember {
  _id: string;
  board: string;
  user: User | string;
  role: BoardRole;
  invitedBy?: User | string;
  createdAt: string;
}
