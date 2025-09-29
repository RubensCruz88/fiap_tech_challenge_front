export interface ApiPaginatedResponse<T> {
  data: T[];
  first: number;
  prev: number | null;
  next: number | null;
  last: number;
  pages: number;
  items: number
}

export interface ApiPostList {
	id: string;
	autor: string;
	titulo: string;
	createdAt: string;
	updatedAt: string;
}

export interface ApiPostDetail {
	id: string;
	autor: string;
	titulo: string;
	createdAt: string;
	updatedAt: string;
	conteudo: string;
}