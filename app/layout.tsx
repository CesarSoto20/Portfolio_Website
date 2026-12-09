import type { Metadata } from 'next';
import { Geist, Geist_Mono } from 'next/font/google';
import './globals.css';

const geistSans = Geist({
	variable: '--font-geist-sans',
	subsets: ['latin'],
});

const geistMono = Geist_Mono({
	variable: '--font-geist-mono',
	subsets: ['latin'],
});

const siteUrl =
	process.env.GITHUB_PAGES === 'true'
		? 'https://cesarsoto20.github.io/Portfolio_Website'
		: process.env.VERCEL_PROJECT_PRODUCTION_URL
			? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
			: process.env.VERCEL_URL
				? `https://${process.env.VERCEL_URL}`
				: 'http://localhost:3000';

export const metadata: Metadata = {
	metadataBase: new URL(siteUrl),
	title: 'Cesar Soto - Software Developer',
	description:
		'Software Engineering student at Western Governors University with a strong interest in backend development and cloud computing. Passionate about building reliable, scalable, and innovative technology solutions that solve real-world problems.',
	keywords: [
		'Software Developer',
		'Clean Code',
		'Minimal Design',
		'Modern Development',
		'Web Development',
		'User Experience',
		'Design Systems',
		'JavaScript',
		'TypeScript',
		'React',
		'Next.js',
		'Performance',
		'Accessibility',
		'Minimalist Portfolio',
		'Cesar Soto',
	],
	authors: [{ name: 'Cesar Soto' }],
	creator: 'Cesar Soto',
	openGraph: {
		title: 'Cesar Soto - Software Developer Portfolio',
		description:
			'Software Engineering student at Western Governors University with a strong interest in backend development and cloud computing.',
		url: '/',
		siteName: 'Cesar Soto - Portfolio',
		locale: 'en_US',
		type: 'website',
	},
	twitter: {
		card: 'summary',
		title: 'Cesar Soto - Software Developer',
		description:
			'Software Engineering student at Western Governors University with a strong interest in backend development and cloud computing.',
	},
	robots: {
		index: true,
		follow: true,
		googleBot: {
			index: true,
			follow: true,
			'max-video-preview': -1,
			'max-image-preview': 'large',
			'max-snippet': -1,
		},
	},
};

export default function RootLayout({
	children,
}: Readonly<{
	children: React.ReactNode;
}>) {
	return (
		<html lang="en" className="scroll-smooth dark" suppressHydrationWarning>
			<head>
				<script
					dangerouslySetInnerHTML={{
						__html: `(function(){try{if(localStorage.getItem('theme')==='light'){document.documentElement.classList.remove('dark');}}catch(e){}})();`,
					}}
				/>
			</head>
			<body suppressHydrationWarning className={`${geistSans.variable} ${geistMono.variable} antialiased`}>
				{children}
			</body>
		</html>
	);
}
