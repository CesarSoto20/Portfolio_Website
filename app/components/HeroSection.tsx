'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';
import CyberCubeWall from './CyberCubeWall';

const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? '';
const profileTags = ['Backend Development', 'Cloud Computing', 'Software Engineering', 'AWS'];

export default function HeroSection() {
	return (
		<motion.section
			id="home"
			initial={{ opacity: 0 }}
			animate={{ opacity: 1 }}
			transition={{ duration: 0.8 }}
			className="min-h-screen flex items-center justify-center relative overflow-hidden pt-24 pb-20 px-6 bg-[#e6eef8] dark:bg-[#050811] transition-colors duration-300"
		>
			{/* 3D Extruded Neon Cube Wall Background */}
			<CyberCubeWall />

			<div className="relative z-10 w-full max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
				{/* Left Column: Headline & Summary */}
				<div className="lg:col-span-7 text-left">
					<motion.h1
						initial={{ y: 30, opacity: 0 }}
						animate={{ y: 0, opacity: 1 }}
						transition={{ duration: 0.7, delay: 0.15 }}
						className="text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight leading-tight mb-6"
					>
						<span className="block text-slate-900 dark:text-white">Software Engineer</span>
						<span className="block bg-clip-text text-transparent bg-gradient-to-r from-cyan-500 via-sky-500 to-blue-600 dark:from-cyan-300 dark:via-sky-400 dark:to-blue-500 animate-title-gradient">
							Backend &amp; Cloud
						</span>
					</motion.h1>

					<motion.p
						initial={{ y: 30, opacity: 0 }}
						animate={{ y: 0, opacity: 1 }}
						transition={{ duration: 0.7, delay: 0.3 }}
						className="text-base md:text-lg text-slate-600 dark:text-slate-300 leading-relaxed max-w-2xl"
					>
						Software Engineering student at Western Governors University with a strong interest in backend development and cloud computing. Passionate about building reliable, scalable, and innovative technology solutions that solve real-world problems. Continuously expanding technical skills through hands-on projects, academic coursework, and practical experience with modern technologies.
					</motion.p>
				</div>

				{/* Right Column: Profile Card */}
				<motion.div
					initial={{ y: 30, opacity: 0 }}
					animate={{ y: 0, opacity: 1 }}
					transition={{ duration: 0.7, delay: 0.35 }}
					className="lg:col-span-5"
				>
					<div className="bg-[#f2f7fd]/90 dark:bg-[#0a1020]/85 backdrop-blur-md border border-sky-300/70 dark:border-cyan-500/25 rounded-2xl p-8 shadow-[0_12px_40px_rgba(14,165,233,0.16)] dark:shadow-[0_0_45px_rgba(34,211,238,0.12)] flex flex-col items-center text-center transition-colors duration-300">
						{/* Circular Profile Photo */}
						<div className="p-1 rounded-full bg-gradient-to-r from-cyan-500 via-sky-500 to-blue-600 dark:from-cyan-400 dark:via-sky-400 dark:to-blue-500 mb-5 shadow-[0_6px_24px_rgba(14,165,233,0.28)] dark:shadow-[0_0_24px_rgba(34,211,238,0.35)]">
							<div className="relative w-32 h-32 rounded-full overflow-hidden bg-slate-100 dark:bg-[#0d1528]">
								<Image
									src={`${basePath}/profile.jpg`}
									alt="Cesar Soto"
									fill
									sizes="128px"
									priority
									className="object-cover object-center"
								/>
							</div>
						</div>

						<h2 className="text-2xl font-bold text-slate-900 dark:text-white mb-1">Cesar Soto</h2>
						<p className="text-sm font-semibold bg-clip-text text-transparent bg-gradient-to-r from-cyan-600 via-sky-600 to-blue-600 dark:from-cyan-300 dark:via-sky-400 dark:to-blue-400 mb-1.5">
							B.S. Software Engineering | Software Development
						</p>
						<p className="text-sm text-slate-500 dark:text-slate-400 mb-6">Western Governors University</p>

						<div className="flex flex-wrap justify-center gap-2">
							{profileTags.map((tag) => (
								<span
									key={tag}
									className="text-xs font-medium px-3 py-1.5 bg-sky-50 text-sky-700 border border-sky-200 dark:bg-cyan-500/10 dark:text-cyan-200 dark:border-cyan-400/25 rounded-full"
								>
									{tag}
								</span>
							))}
						</div>
					</div>
				</motion.div>
			</div>

			<motion.div
				initial={{ y: 20, opacity: 0 }}
				animate={{ y: 0, opacity: 1 }}
				transition={{ duration: 0.7, delay: 0.6 }}
				className="absolute bottom-8 left-1/2 transform -translate-x-1/2 hidden sm:block"
			>
				<div className="animate-bounce">
					<svg className="w-6 h-6 text-sky-600/80 dark:text-cyan-400/80" fill="none" stroke="currentColor" viewBox="0 0 24 24">
						<path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 14l-7 7m0 0l-7-7m7 7V3" />
					</svg>
				</div>
			</motion.div>
		</motion.section>
	);
}
