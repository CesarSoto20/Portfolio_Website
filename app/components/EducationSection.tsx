'use client';

import { motion } from 'framer-motion';

const coursework = [
	'Data Structures & Algorithms',
	'Database Management',
	'Network and Security',
	'Web Development',
	'Version Control',
	'Computer Architecture & Operating Systems',
	'Python Programming & Object-Oriented Design',
];

const certifications = [
	{
		name: 'AWS Certified Cloud Practitioner',
		issuer: 'Amazon Web Services',
		date: 'October 2026',
	},
];

export default function EducationSection() {
	return (
		<section
			id="education"
			className="scroll-mt-16 py-12 md:py-20 bg-gradient-to-b from-[#d2e4f8] to-[#e6eef8] dark:from-[#081329] dark:to-[#050811] transition-colors duration-300"
		>
			<div className="max-w-5xl mx-auto px-4">
				<motion.h2
					initial={{ opacity: 0, y: 20 }}
					whileInView={{ opacity: 1, y: 0 }}
					viewport={{ once: true }}
					transition={{ duration: 0.6 }}
					className="text-3xl md:text-4xl font-bold mb-8 md:mb-12 text-center text-slate-900 dark:text-white"
				>
					Education
				</motion.h2>

				<div className="space-y-6">
					<motion.div
						initial={{ opacity: 0, y: 20 }}
						whileInView={{ opacity: 1, y: 0 }}
						viewport={{ once: true }}
						transition={{ duration: 0.6, delay: 0.1 }}
						whileHover={{ scale: 1.01 }}
						className="bg-[#f2f7fd]/90 dark:bg-[#0a1020]/85 backdrop-blur-md border border-sky-300/60 hover:border-sky-500/70 dark:border-cyan-500/20 dark:hover:border-cyan-400/50 rounded-xl p-6 md:p-8 shadow-md hover:shadow-lg dark:shadow-[0_8px_30px_rgba(0,0,0,0.4)] dark:hover:shadow-[0_0_28px_rgba(34,211,238,0.14)] transition-all duration-300"
					>
						<div className="flex flex-col md:flex-row md:items-center md:justify-between gap-2 mb-4">
							<div>
								<h3 className="text-xl md:text-2xl font-bold text-slate-900 dark:text-white">Western Governors University</h3>
								<p className="text-base md:text-lg font-medium bg-clip-text text-transparent bg-gradient-to-r from-cyan-600 via-sky-600 to-blue-600 dark:from-cyan-300 dark:via-sky-400 dark:to-blue-400">
									Bachelor of Science in Software Engineering
								</p>
							</div>
							<div className="flex flex-col md:items-end gap-1">
								<span className="inline-block w-fit text-sm font-medium px-3 py-1 bg-sky-50 text-sky-700 border border-sky-200 dark:bg-cyan-500/15 dark:text-cyan-300 dark:border-cyan-400/25 rounded-full">
									Expected January 2028
								</span>
								<span className="text-sm text-slate-500 dark:text-slate-400">Salt Lake City, UT</span>
							</div>
						</div>

						<div className="pt-4 border-t border-slate-200/80 dark:border-cyan-500/15">
							<h4 className="text-sm font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-3">
								Relevant Coursework
							</h4>
							<div className="flex flex-wrap gap-2">
								{coursework.map((course) => (
									<span
										key={course}
										className="text-sm px-3 py-1.5 bg-slate-100 text-slate-700 border border-slate-200 hover:border-sky-300 dark:bg-slate-800/80 dark:text-slate-200 dark:border-slate-700/80 dark:hover:border-cyan-400/40 rounded-full transition-colors"
									>
										{course}
									</span>
								))}
							</div>
						</div>
					</motion.div>

					<motion.div
						initial={{ opacity: 0, y: 20 }}
						whileInView={{ opacity: 1, y: 0 }}
						viewport={{ once: true }}
						transition={{ duration: 0.6, delay: 0.2 }}
						whileHover={{ scale: 1.01 }}
						className="bg-[#f2f7fd]/90 dark:bg-[#0a1020]/85 backdrop-blur-md border border-sky-300/60 hover:border-sky-500/70 dark:border-cyan-500/20 dark:hover:border-cyan-400/50 rounded-xl p-6 md:p-8 shadow-md hover:shadow-lg dark:shadow-[0_8px_30px_rgba(0,0,0,0.4)] dark:hover:shadow-[0_0_28px_rgba(34,211,238,0.14)] transition-all duration-300"
					>
						<h3 className="text-sm font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-4">
							Certifications
						</h3>
						<div className="space-y-4">
							{certifications.map((cert) => (
								<div key={cert.name} className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
									<div>
										<h4 className="text-lg font-semibold text-slate-900 dark:text-white">{cert.name}</h4>
										<p className="text-sm text-slate-500 dark:text-slate-400">{cert.issuer}</p>
									</div>
									<span className="inline-block w-fit text-sm font-medium px-3 py-1 bg-sky-50 text-sky-700 border border-sky-200 dark:bg-cyan-500/15 dark:text-cyan-300 dark:border-cyan-400/25 rounded-full">
										{cert.date}
									</span>
								</div>
							))}
						</div>
					</motion.div>
				</div>
			</div>
		</section>
	);
}

