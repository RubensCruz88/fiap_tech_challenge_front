import { CardPost } from "@/components/CardPost";
import { PostRepository } from "@/lib/api/repositories/post/postRepository";
import Link from "next/link";

type PostPageProps = {
  searchParams: Promise<{
    page?: string
  }>
}

export default async function Home({ searchParams }: PostPageProps) {
	const params = await searchParams
	const currentPage = Number(params?.page ?? 1)
	const postRepository = new PostRepository()

	const {data: posts, prev, next} = await postRepository.findAll(currentPage)

	return (
		<>
			{posts.map(post => (
				<CardPost post={post} key={post.id} />	
			))}
			{prev && <Link href={`/?page=${prev}`}>Página anterior</Link>}
			{next && <Link href={`/?page=${next}`}>Próxima página</Link>}
		</>
	);
}
