'use client';

import { motion } from 'framer-motion';

const skills = ['Python', 'Java', 'JavaScript', 'HTML', 'CSS', 'SQL', 'FastAPI', 'Angular', 'Git', 'GitHub', 'AWS'];

export default function SkillsSection() {
	return (
		<section
			id="skills"
			className="scroll-mt-16 py-12 md:py-20 bg-gradient-to-b from-[#e6eef8] to-[#d2e4f8] dark:from-[#050811] dark:to-[#081329] transition-colors duration-300"
		>
			<div className="max-w-7xl mx-auto px-4">
				<motion.h2
					initial={{ opacity: 0, y: 20 }}
					whileInView={{ opacity: 1, y: 0 }}
					viewport={{ once: true }}
					transition={{ duration: 0.6 }}
					className="text-3xl md:text-4xl font-bold mb-8 md:mb-12 text-center text-slate-900 dark:text-white"
				>
					Skills &amp; Technologies
				</motion.h2>

				<div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-8">
					{skills.map((skill, index) => (
						<motion.div
							key={skill}
							initial={{ opacity: 0, scale: 0.8 }}
							whileInView={{ opacity: 1, scale: 1 }}
							viewport={{ once: true }}
							transition={{ duration: 0.4, delay: index * 0.1 }}
							whileHover={{ scale: 1.05 }}
							className="bg-[#f2f7fd]/90 dark:bg-[#0a1020]/85 backdrop-blur-md border border-sky-300/60 hover:border-sky-500/80 dark:border-cyan-500/20 dark:hover:border-cyan-400/60 rounded-xl p-6 text-center transition-all duration-300 shadow-md hover:shadow-lg dark:shadow-[0_4px_20px_rgba(0,0,0,0.35)] dark:hover:shadow-[0_0_24px_rgba(34,211,238,0.16)]"
						>
							<h3 className="text-lg font-semibold text-slate-800 dark:text-slate-100">{skill}</h3>
						</motion.div>
					))}
				</div>
			</div>
		</section>
	);
}
