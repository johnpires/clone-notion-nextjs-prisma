export interface Page {
  id: string;
  title: string;
  icon?: string;
  coverImage?: string;
  parentId?: string | null;
  workspaceId: string;
  createdById: string;
  isArchived: boolean;
  isFavorite: boolean;
  isPublished: boolean;
  position: number;
  children?: Page[];
  blocks?: Block[];
  createdAt: Date;
  updatedAt: Date;
}

export interface Block {
  id: string;
  type: BlockType;
  content: string;
  properties?: Record<string, unknown>;
  parentId?: string | null;
  pageId: string;
  position: number;
  children?: Block[];
  createdAt: Date;
  updatedAt: Date;
}

export type BlockType =
  | 'text'
  | 'heading1'
  | 'heading2'
  | 'heading3'
  | 'bulletList'
  | 'numberedList'
  | 'todo'
  | 'code'
  | 'quote'
  | 'divider'
  | 'image'
  | 'callout'
  | 'toggle';
