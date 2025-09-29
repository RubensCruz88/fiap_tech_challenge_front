'use client';

import styles from './postForm.module.css';

export function PostForm() {
	return (
		<form action='' className={styles.container}>
			<div className={styles.titleGroup}>
				<label htmlFor="titulo">Título:</label>
				<input id='titulo'/>
			</div>
			<div className={styles.contentGroup}>
				<label htmlFor="conteudo">Conteúdo:</label>
				<textarea id='conteudo' rows={4}/>
			</div>

			<button type='submit' className={styles.submit}>Enviar</button>
		</form>
	)
}