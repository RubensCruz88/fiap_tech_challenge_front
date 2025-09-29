import { PostRepository } from "@/lib/api/repositories/post/postRepository"
import Link from "next/link"

type PostPageProps = {
  searchParams: Promise<{
    page?: string
  }>
}

export default async function AdminPostListPage({ searchParams }: PostPageProps) {
	const params = await searchParams
	const currentPage = Number(params?.page ?? 1)
	const postRepository = new PostRepository()

	const {data: posts, prev, next} = await postRepository.getPostsByAuthor('Alice Demo',currentPage)

	return (
		<>
		<div>
			<Link href={`/admin/posts/new`}>Novo Post</Link>
		</div>
		<div>
			{posts.map(post => (
				<Link href={`/${post.id}`} key={post.id}>{post.titulo}</Link>	
			))}
			{prev && <Link href={`/?page=${prev}`}>Página anterior</Link>}
			{next && <Link href={`/?page=${next}`}>Próxima página</Link>}
		</div>
		</>
	);

}