export interface PaginatedResponse<T> {
  data: T[];
  prev: number | null;
  next: number | null;
}

export interface PostList {
	id: string;
	autor: string;
	titulo: string;
	createdAt: string;
	updatedAt: string;
}
