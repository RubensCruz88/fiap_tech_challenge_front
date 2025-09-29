import { PostList } from "@/lib/api/repositories/domain/postList.types";
import { jsonToDate } from "@/utils/dateFormatter";

export class PostListModel {
	id: string;
	autor: string;
	titulo: string;
	createdAt: Date;
	updatedAt: Date;

	constructor(post: PostList) {
		this.id = post.id;
		this.autor = post.autor
		this.titulo = post.titulo
		this.createdAt = jsonToDate(post.createdAt)
		this.updatedAt = jsonToDate(post.updatedAt)
	}
}