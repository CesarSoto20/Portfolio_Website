'use client';

import { motion } from 'framer-motion';

export default function AboutSection() {
	return (
		<section
			id="about"
			className="scroll-mt-16 py-12 md:py-20 bg-gradient-to-b from-[#e6eef8] via-[#dce8f7] to-[#e6eef8] dark:from-[#050811] dark:via-[#070e1f] dark:to-[#050811] transition-colors duration-300"
		>
			<div className="max-w-5xl mx-auto px-4">
				<motion.h2
					initial={{ opacity: 0, y: 20 }}
					whileInView={{ opacity: 1, y: 0 }}
					viewport={{ once: true }}
					transition={{ duration: 0.6 }}
					className="text-3xl md:text-4xl font-bold mb-8 md:mb-12 text-center text-slate-900 dark:text-white"
				>
					About Me
				</motion.h2>

				<motion.div
					initial={{ opacity: 0, y: 20 }}
					whileInView={{ opacity: 1, y: 0 }}
					viewport={{ once: true }}
					transition={{ duration: 0.6, delay: 0.1 }}
					className="bg-[#f2f7fd]/90 dark:bg-[#0a1020]/85 backdrop-blur-md border border-sky-300/60 dark:border-cyan-500/20 rounded-xl p-6 md:p-8 shadow-md dark:shadow-[0_0_30px_rgba(34,211,238,0.08)]"
				>
					<p className="text-base md:text-lg text-slate-600 dark:text-slate-300 leading-relaxed mb-4">
						I&apos;m Cesar Soto, a Software Engineering student at Western Governors University with a strong focus on backend development and cloud computing. I enjoy turning complex requirements into clean, dependable systems—from designing APIs and relational database schemas to deploying cloud-backed applications.
					</p>
					<p className="text-base md:text-lg text-slate-600 dark:text-slate-300 leading-relaxed">
						I spend my time building hands-on projects with Python, FastAPI, Angular, and SQL while sharpening my fundamentals in data structures, algorithms, and software architecture.
					</p>
				</motion.div>
			</div>
		</section>
	);
}

