'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';
import Link from 'next/link';

const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? '';

interface Project {
	id: number;
	title: string;
	description: string;
	image: string;
	url?: string;
	github?: string;
}

const projects: Project[] = [
	{
		id: 1,
		title: 'FastAPI To-Do API',
		description: 'A RESTful To-Do API built with FastAPI',
		image: '/code.jpg',
		github: 'https://github.com/CesarSoto20/fastAPI-To-Do',
	},
	{
		id: 2,
		title: 'Interactive World Map',
		description: 'Explore global data through an interactive map interface.',
		image: '/laptop.jpg',
		github: 'https://github.com/CesarSoto20/World-Map',
	},
	{
		id: 3,
		title: 'Motivational Quote App',
		description: 'Cloud-hosted application delivering daily motivational quotes.',
		image: '/laptop.jpg',
		url: 'https://simple-quote-website.s3.us-east-2.amazonaws.com/index.html',
		github: 'https://github.com/CesarSoto20/Simple-Quote-Website',
	},
	/* {
		id: 4,
		title: 'Portfolio Generator',
		description: 'Dynamic portfolio generator for developers',
		image: '/laptop.jpg',
		url: '#',
	}, */
];

export default function ProjectsSection() {
	return (
		<section id="projects" className="scroll-mt-16 py-12 md:py-20 px-4 max-w-7xl mx-auto">
			<motion.h2
				initial={{ opacity: 0, y: 20 }}
				whileInView={{ opacity: 1, y: 0 }}
				viewport={{ once: true }}
				transition={{ duration: 0.6 }}
				className="text-3xl md:text-4xl font-bold mb-8 md:mb-12 text-center text-slate-900 dark:text-white"
			>
				Featured Projects
			</motion.h2>

			<div className="grid grid-cols-1 md:grid-cols-2 gap-8">
				{projects.map((project) => (
					<motion.div
						key={project.id}
						initial={{ opacity: 0, y: 20 }}
						whileInView={{ opacity: 1, y: 0 }}
						viewport={{ once: true }}
						transition={{ duration: 0.6, delay: project.id * 0.1 }}
						whileHover={{ scale: 1.02 }}
						className="group relative aspect-video bg-white dark:bg-[#0a1020] rounded-xl overflow-hidden border border-sky-200/80 hover:border-sky-400/70 dark:border-cyan-500/20 dark:hover:border-cyan-400/50 shadow-[0_8px_24px_rgba(15,23,42,0.1)] hover:shadow-[0_12px_32px_rgba(14,165,233,0.18)] dark:shadow-[0_8px_30px_rgba(0,0,0,0.45)] dark:hover:shadow-[0_0_30px_rgba(34,211,238,0.16)] transition-all duration-300"
					>
						<Image src={`${basePath}${project.image}`} alt={project.title} fill sizes="(max-width: 768px) 100vw, 50vw" className="object-cover transition-transform duration-300 group-hover:scale-105" />
						<div className="absolute inset-0 bg-gradient-to-b from-slate-900/15 via-slate-900/55 to-slate-950/90 dark:from-[#050811]/20 dark:via-[#050811]/60 dark:to-[#050811]/95 group-hover:to-slate-950 dark:group-hover:to-[#050811] transition-colors duration-300" />
						<div className="absolute inset-0 p-6 flex flex-col justify-end">
							<h3 className="text-xl font-bold mb-2 text-white">{project.title}</h3>
							<p className="text-slate-200 dark:text-slate-300 mb-4 line-clamp-2">{project.description}</p>
							<div className="flex gap-4">
								{project.url && (
									<Link
										href={project.url}
										target={project.url.startsWith('http') ? '_blank' : undefined}
										rel={project.url.startsWith('http') ? 'noopener noreferrer' : undefined}
										className="text-sm px-4 py-2 bg-cyan-400/15 hover:bg-cyan-400/25 text-cyan-100 border border-cyan-300/30 rounded-full transition-all duration-300 backdrop-blur-sm"
									>
										View Project
									</Link>
								)}
								{project.github && (
									<Link
										href={project.github}
										target={project.github.startsWith('http') ? '_blank' : undefined}
										rel={project.github.startsWith('http') ? 'noopener noreferrer' : undefined}
										className="text-sm font-medium px-4 py-2 bg-gradient-to-r from-cyan-400 to-blue-500 hover:from-cyan-300 hover:to-blue-400 text-slate-950 rounded-full transition-all duration-300"
									>
										GitHub
									</Link>
								)}
							</div>
						</div>
					</motion.div>
				))}
			</div>
		</section>
	);
}
