import { PostDetail } from "@/lib/api/repositories/domain/postDetail.types";
import { jsonToDate } from "@/utils/dateFormatter";

export class PostDetailModel {
	id: string;
	autor: string;
	titulo: string;
	conteudo: string;
	createdAt: Date;
	updatedAt: Date;

	constructor(post: PostDetail) {
		this.id = post.id;
		this.autor = post.autor
		this.titulo = post.titulo
		this.createdAt = jsonToDate(post.createdAt)
		this.updatedAt = jsonToDate(post.updatedAt)
		this.conteudo = post.conteudo

	}
}