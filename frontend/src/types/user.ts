export interface User {
  id: string;
  name: string;
  email: string;
  image?: string;
  workspaces?: Workspace[];
  createdAt: Date;
  updatedAt: Date;
}

export interface Workspace {
  id: string;
  name: string;
  icon?: string;
  ownerId: string;
  members?: WorkspaceMember[];
  pages?: import('./page').Page[];
  createdAt: Date;
  updatedAt: Date;
}

export interface WorkspaceMember {
  id: string;
  userId: string;
  workspaceId: string;
  role: 'OWNER' | 'ADMIN' | 'MEMBER' | 'GUEST';
  user?: User;
  createdAt: Date;
}
