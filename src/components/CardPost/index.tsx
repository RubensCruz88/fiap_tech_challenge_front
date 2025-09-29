import React from "react"
import styles from './cardPost.module.css';
import Link from "next/link";
import { PostListModel } from "@/models/post/postListModel";

interface CardPostProps {
	post: PostListModel
}

export const CardPost: React.FC<CardPostProps> = ({ post }) => {
	return (
		<Link className={styles.link} href={`/posts/${post.id}`}>
			<article className={styles.card}>
				<header className={styles.header}>
					{post.autor}
				</header>
				<section className={styles.content}>
					{post.titulo}
				</section>
			</article>
		</Link>
		
	)
}