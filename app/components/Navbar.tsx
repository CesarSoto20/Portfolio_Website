'use client';

import { useEffect, useState } from 'react';

const navLinks = [
	{ label: 'About', href: '#about' },
	{ label: 'Projects', href: '#projects' },
	{ label: 'Skills', href: '#skills' },
	{ label: 'Education', href: '#education' },
	{ label: 'Contact', href: '#contact' },
];

export default function Navbar() {
	const [menuOpen, setMenuOpen] = useState(false);
	const [isDark, setIsDark] = useState(true);

	useEffect(() => {
		setIsDark(document.documentElement.classList.contains('dark'));
	}, []);

	const toggleTheme = () => {
		const nextIsDark = !isDark;
		setIsDark(nextIsDark);
		document.documentElement.classList.toggle('dark', nextIsDark);
		try {
			localStorage.setItem('theme', nextIsDark ? 'dark' : 'light');
		} catch {
			// Ignore storage errors in private browsing
		}
	};

	return (
		<header className="fixed top-0 left-0 right-0 z-50 bg-[#eef4fb]/85 dark:bg-[#050811]/80 backdrop-blur-md border-b border-sky-300/50 dark:border-cyan-500/15 transition-colors duration-300">
			<nav className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
				<a
					href="#home"
					className="text-lg font-bold bg-clip-text text-transparent bg-gradient-to-r from-cyan-600 via-sky-600 to-blue-600 dark:from-cyan-300 dark:via-sky-400 dark:to-blue-500"
				>
					Cesar Soto
				</a>

				{/* Desktop Links + Theme Toggle */}
				<div className="hidden md:flex items-center gap-8">
					{navLinks.map((link) => (
						<a
							key={link.href}
							href={link.href}
							className="text-sm font-medium text-slate-600 hover:text-sky-600 dark:text-slate-300 dark:hover:text-cyan-300 transition-colors"
						>
							{link.label}
						</a>
					))}

					<button
						type="button"
						onClick={toggleTheme}
						aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
						title={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
						className="flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-medium bg-sky-50 text-sky-700 border border-sky-200 hover:bg-sky-100 dark:bg-[#0a1020] dark:text-cyan-300 dark:border-cyan-500/30 dark:hover:border-cyan-400 dark:hover:bg-cyan-500/10 transition-all"
					>
						{isDark ? (
							<>
								<svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
									<path
										strokeLinecap="round"
										strokeLinejoin="round"
										strokeWidth="2"
										d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z"
									/>
								</svg>
								<span>Light</span>
							</>
						) : (
							<>
								<svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
									<path
										strokeLinecap="round"
										strokeLinejoin="round"
										strokeWidth="2"
										d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z"
									/>
								</svg>
								<span>Dark</span>
							</>
						)}
					</button>
				</div>

				{/* Mobile Theme Toggle + Menu Button */}
				<div className="md:hidden flex items-center gap-2">
					<button
						type="button"
						onClick={toggleTheme}
						aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
						className="p-2 rounded-full bg-sky-50 text-sky-700 border border-sky-200 hover:bg-sky-100 dark:bg-[#0a1020] dark:text-cyan-300 dark:border-cyan-500/30 dark:hover:border-cyan-400 transition-colors"
					>
						{isDark ? (
							<svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
								<path
									strokeLinecap="round"
									strokeLinejoin="round"
									strokeWidth="2"
									d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z"
								/>
							</svg>
						) : (
							<svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
								<path
									strokeLinecap="round"
									strokeLinejoin="round"
									strokeWidth="2"
									d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z"
								/>
							</svg>
						)}
					</button>

					<button
						type="button"
						onClick={() => setMenuOpen((prev) => !prev)}
						aria-label="Toggle navigation menu"
						aria-expanded={menuOpen}
						className="p-2 rounded-lg text-slate-600 hover:text-sky-600 hover:bg-sky-50 dark:text-slate-300 dark:hover:text-cyan-300 dark:hover:bg-cyan-500/10 transition-colors"
					>
						{menuOpen ? (
							<svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
								<path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
							</svg>
						) : (
							<svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
								<path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16" />
							</svg>
						)}
					</button>
				</div>
			</nav>

			{/* Mobile Dropdown */}
			{menuOpen && (
				<div className="md:hidden bg-[#eef4fb]/95 dark:bg-[#070c1a]/95 backdrop-blur-md border-b border-sky-300/50 dark:border-cyan-500/15 px-6 py-4 space-y-3">
					{navLinks.map((link) => (
						<a
							key={link.href}
							href={link.href}
							onClick={() => setMenuOpen(false)}
							className="block text-sm font-medium text-slate-700 hover:text-sky-600 dark:text-slate-200 dark:hover:text-cyan-300 transition-colors py-1"
						>
							{link.label}
						</a>
					))}
				</div>
			)}
		</header>
	);
}
