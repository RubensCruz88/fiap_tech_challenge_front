import Image from 'next/image';
import styles from './header.module.css';
import logo from './logo.png';
import Link from 'next/link';

export const Header: React.FC = () => {
	return (
		<header className={styles.header}>
			<div className={styles.logoContainer}>
				<Image 
					src={logo} 
					alt='logo do tech blog' 
					fill 
					style={{objectFit: 'contain'}}
				/>
			</div>

			<nav className={styles.nav}>
				<Link href="/" className={styles.navLink}>Home</Link>
				<Link href="/admin/posts" className={styles.navLink}>Meus Posts</Link>
				<Link href="/login" className={styles.navLink}>Login</Link>
			</nav>
		</header>
	)
}