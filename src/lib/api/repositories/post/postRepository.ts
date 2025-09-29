import { PostListModel } from "@/models/post/postListModel";
import { IPostRepository } from "../interfaces/postRepository.interface";
import { PaginatedResponse } from "../domain/postList.types";
import { ApiPaginatedResponse, ApiPostDetail, ApiPostList } from "../../types/api.types";
import { PostDetailModel } from "@/models/post/postDetailModel";

export class PostRepository implements IPostRepository {
	private postsPerPage = '_per_page=3'
	private apiUrl = `${process.env.API_URL || ''}/posts`

	async findAll(currentPage: number = 1): Promise<PaginatedResponse<PostListModel>> {
		const apiUrl = `${this.apiUrl}?_page=${currentPage}&${this.postsPerPage}`
		const response = await fetch(apiUrl);

		if(!response.ok) {
			throw new Error("Erro na resposta da requisição")
		}

		const responseData: ApiPaginatedResponse<ApiPostList> = await response.json()

		const formattedPosts = responseData.data.map(post => new PostListModel(post))

		const paginatedResponse = {
			prev: responseData.prev,
			next: responseData.next,
			data: formattedPosts
		}

		return paginatedResponse
	}

	async getById(postId: string): Promise<PostDetailModel> {
		const apiUrl = `${this.apiUrl}/${postId}`
		const response = await fetch(apiUrl);

		if(!response.ok) {
			throw new Error("Post não encontrado")
		}

		const responseData: ApiPostDetail = await response.json()

		const formattedPost = new PostDetailModel(responseData)

		return formattedPost
	}

	async getPostsByAuthor(author: string, currentPage: number = 1): Promise<PaginatedResponse<PostListModel>> {
		const apiUrl = `${this.apiUrl}?_page=${currentPage}&${this.postsPerPage}&autor=${author}`
		const response = await fetch(apiUrl);

		if(!response.ok) {
			throw new Error("Erro na resposta da requisição")
		}

		const responseData: ApiPaginatedResponse<ApiPostList> = await response.json()

		const formattedPosts = responseData.data.map(post => new PostListModel(post))

		const paginatedResponse = {
			prev: responseData.prev,
			next: responseData.next,
			data: formattedPosts
		}

		return paginatedResponse
	}
}

