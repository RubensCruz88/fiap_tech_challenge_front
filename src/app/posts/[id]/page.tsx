import { PostRepository } from "@/lib/api/repositories/post/postRepository"
import { dateToPostString } from "@/utils/dateFormatter"
import Link from "next/link"

type PostPageProps = {
  params: Promise<{
    id: string
  }>
}

export default async function PostPage({ params }: PostPageProps) {
	const { id } = await params
	const postRepository = new PostRepository()

	const post = await postRepository.getById(id)
	const formattedPostDate = dateToPostString(post.createdAt)

	return (
		<>
			<article className="blog-post">
				<h1 className="post-title">{post.titulo}</h1>
				<p className="post-meta">Publicado em {formattedPostDate} por <span className="author">{post.autor}</span></p>
				
				<div className="post-content">{post.conteudo}</div>
			</article>
			<Link href={`/`}>Voltar</Link>
		</>
	)
}
