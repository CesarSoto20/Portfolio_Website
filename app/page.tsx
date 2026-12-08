import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import AboutSection from './components/AboutSection';
import ProjectsSection from './components/ProjectsSection';
import SkillsSection from './components/SkillsSection';
import EducationSection from './components/EducationSection';
import ContactSection from './components/ContactSection';

export default function MinimalModernPortfolio() {
	return (
		<div className="min-h-screen bg-[#e6eef8] text-slate-900 dark:bg-[#050811] dark:text-slate-100 transition-colors duration-300">
			<Navbar />
			<HeroSection />
			<AboutSection />
			<ProjectsSection />
			<SkillsSection />
			<EducationSection />
			<ContactSection />
		</div>
	);
}
