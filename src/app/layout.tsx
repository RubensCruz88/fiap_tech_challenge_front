import { Metadata } from "next";
import './globals.css';
import { Header } from "@/components/Header";
import { Roboto } from 'next/font/google';

export const metadata: Metadata = {
  title: "Blog",
  description: "Blog para tech challenge da FIAP",
};

const roboto = Roboto({
	weight: ['400','600'],
	style: ['normal'],
	subsets: ['latin']
})

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
	<html lang="pt-br" className={roboto.className}>
		<body>
			<Header />
			<div className="app-container">
				{children}
			</div>
		</body>
	</html>
  );
}
