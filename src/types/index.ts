// src/types/index.ts
export interface TabItem {
  name: string;
  path: string;
  componentName?: string; // KeepAlive용
}

export interface UserData {
  id: number;
  name: string;
  email: string;
  role: 'Admin' | 'User';
}

export interface SearchParams {
  keyword: string;
  type: string;
}