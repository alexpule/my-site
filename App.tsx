import { useState, useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { CustomCursor } from './components/CustomCursor';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { ProjectGrid } from './components/ProjectGrid';
import { ProjectDetail } from './components/ProjectDetail';
import { ContactSection } from './components/ContactSection';
import { CrossNav } from './components/CrossNav';
import { projects, sections, Project } from './data/projects';
import { cn } from './utils/cn';

function App() {
  const [activeSection, setActiveSection] = useState<string>('Главная');
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [isHoveringInteractive, setIsHoveringInteractive] = useState(false);

  // Global hover listener for custom cursor
  useEffect(() => {
    const handleMouseOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      if (
        target.tagName === 'BUTTON' || 
        target.tagName === 'A' || 
        target.closest('button') || 
        target.closest('a') ||
        target.dataset.cursor === 'hover' ||
        target.closest('[data-cursor="hover"]')
      ) {
        setIsHoveringInteractive(true);
      } else {
        setIsHoveringInteractive(false);
      }
    };
    
    window.addEventListener('mouseover', handleMouseOver);
    return () => window.removeEventListener('mouseover', handleMouseOver);
  }, []);

  const isWhiteTheme = selectedProject !== null;

  // Filter projects if a specific section is active
  const displayedProjects = activeSection === 'Главная' || activeSection === 'Связь'
    ? projects
    : projects.filter(p => p.type === activeSection);

  const renderContent = () => {
    if (selectedProject) {
      return (
        <ProjectDetail 
          project={selectedProject} 
          onBack={() => setSelectedProject(null)} 
        />
      );
    }

    if (activeSection === 'Связь') {
      return (
        <div className="pt-32 min-h-screen bg-insolia-black">
          <ContactSection />
        </div>
      );
    }

    const currentSectionData = activeSection !== 'Главная' ? sections[activeSection as keyof typeof sections] : null;

    return (
      <>
        <Hero 
          title={currentSectionData?.title || 'INSOLIA'}
          description={currentSectionData?.description || 'Мультидисциплинарная студия премиального цифрового и визуального искусства.'}
          buttonText={currentSectionData?.buttonText || 'Исследовать'}
          videoUrl={currentSectionData?.video || 'https://cdn.pixabay.com/video/2022/02/11/107386-676510363_large.mp4'}
          posterUrl={currentSectionData?.poster || 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=2000&auto=format&fit=crop'}
        />
        <ProjectGrid 
          projects={displayedProjects}
          onProjectClick={(project) => setSelectedProject(project)}
        />
        <CrossNav onSectionSelect={setActiveSection} />
        <ContactSection />
      </>
    );
  };

  return (
    <div className={cn(
      "min-h-screen transition-colors duration-1000 ease-in-out relative",
      isWhiteTheme ? "bg-insolia-white text-insolia-black" : "bg-insolia-black text-insolia-white"
    )}>
      <CustomCursor isHovering={isHoveringInteractive} isWhiteTheme={isWhiteTheme} />
      
      <Header 
        activeSection={activeSection} 
        setActiveSection={(s) => {
          setActiveSection(s);
          setSelectedProject(null);
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }} 
        isWhiteTheme={isWhiteTheme}
      />

      <AnimatePresence mode="wait">
        <motion.main
          key={selectedProject ? `detail-${selectedProject.id}` : `section-${activeSection}`}
          initial={{ opacity: 0, filter: 'blur(10px)' }}
          animate={{ opacity: 1, filter: 'blur(0px)' }}
          exit={{ opacity: 0, filter: 'blur(10px)' }}
          transition={{ duration: 0.6 }}
        >
          {renderContent()}
        </motion.main>
      </AnimatePresence>

      <footer className={cn(
        "py-8 text-center text-xs tracking-widest uppercase transition-colors duration-1000",
        isWhiteTheme ? "bg-insolia-white text-insolia-black/50" : "bg-insolia-black text-insolia-silver border-t border-insolia-white/10"
      )}>
        <p>&copy; {new Date().getFullYear()} INSOLIA STUDIO. All rights reserved.</p>
        <p className="mt-2 opacity-50">Designed for Beget Hosting</p>
      </footer>
    </div>
  );
}

export default App;
