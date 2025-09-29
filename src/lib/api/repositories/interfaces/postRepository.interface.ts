import { PostListModel } from "@/models/post/postListModel";
import { PaginatedResponse } from "../domain/postList.types";
import { PostDetailModel } from "@/models/post/postDetailModel";

export interface IPostRepository {
	findAll(currentPage?: number): Promise<PaginatedResponse<PostListModel>>
	getById(postId: string): Promise<PostDetailModel>
	getPostsByAuthor(author: string, currentPage?: number): Promise<PaginatedResponse<PostListModel>>
}