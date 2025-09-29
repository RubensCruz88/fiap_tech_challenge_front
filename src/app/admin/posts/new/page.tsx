import { PostForm } from '@/components/postForm/indext'

export default async function AdminPostNewPage() {
	return (
		<div>
			<h1>Novo Post</h1>
			<PostForm />
		</div>
	)
}