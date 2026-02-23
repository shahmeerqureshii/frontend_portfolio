import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight } from 'lucide-react';
// import { ExternalLink, Github, ArrowRight } from 'lucide-react';


gsap.registerPlugin(ScrollTrigger);

const projects = [
  {
    id: 1,
    title: 'E-Commerce Platform',
    category: 'Web Development',
    image: '/portfolio-3.png',
    description: 'A modern e-commerce platform with light theme and seamless shopping experience.',
    tech: ['React', 'Next.js', 'Tailwind'],
    liveUrl: '#',
    githubUrl: '#',
  },
  {
    id: 2,
    title: 'Portfolio Website',
    category: 'Web Development',
    image: '/portfolio-2.png',
    description: 'Bold and vibrant portfolio website with striking visual design.',
    tech: ['Typescript', 'Next.js', 'React'],
    liveUrl: '#',
    githubUrl: '#',
  },
  {
    id: 3,
    title: 'SaaS Dashboard',
    category: 'UI/UX Design',
    image: '/portfolio-5.png',
    description: 'Clean and intuitive dashboard for data visualization and analytics.',
    tech: ['React', 'Next.js', 'Tailwind'],
    liveUrl: '#',
    githubUrl: '#',
  },
  {
    id: 4,
    title: 'Restaurant Website',
    category: 'Web Development',
    image: '/portfolio-1.png',
    description: 'Elegant restaurant website with online reservation system.',
    tech: ['Next.js', 'React', 'Tailwind'],
    liveUrl: '#',
    githubUrl: '#',
  },
  {
    id: 5,
    title: 'Movie Website',
    category: 'Web Design',
    image: '/portfolio-4.png',
    description: 'Minimalist movie website with a focus on visual storytelling.',
    tech: ['HTML/CSS', 'JavaScript', 'Bootstrap'],
    liveUrl: '#',
    githubUrl: '#',
  },
  {
    id: 6,
    title: 'Wedding Invitation',
    category: 'Web Development',
    image: '/portfolio-6.png',
    description: 'Clean and elegant wedding invitation website with functionality.',
    tech: ['HTML/CSS', 'JavaScript', 'Bootstrap'],
    liveUrl: '#',
    githubUrl: '#',
  },
];

export default function Portfolio() {
  const sectionRef = useRef<HTMLElement>(null);
  const gridRef = useRef<HTMLDivElement>(null);
  const [hoveredId, setHoveredId] = useState<number | null>(null);
  const [touchedId, setTouchedId] = useState<number | null>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const cards = gridRef.current?.querySelectorAll('.portfolio-card');
      if (!cards) return;

      cards.forEach((card, index) => {
        gsap.fromTo(
          card,
          { 
            rotateX: 45, 
            y: 100, 
            opacity: 0 
          },
          {
            rotateX: 0,
            y: 0,
            opacity: 1,
            duration: 0.8,
            ease: 'expo.out',
            scrollTrigger: {
              trigger: card,
              start: 'top 85%',
            },
            delay: index * 0.1,
          }
        );
      });

      // Parallax for even/odd columns - only on non-touch devices
      const isTouch = window.matchMedia('(pointer: coarse)').matches;
      if (!isTouch) {
        cards.forEach((card, index) => {
          const yValue = index % 2 === 0 ? -50 : -100;
          gsap.to(card, {
            y: yValue,
            ease: 'none',
            scrollTrigger: {
              trigger: sectionRef.current,
              start: 'top bottom',
              end: 'bottom top',
              scrub: true,
            },
          });
        });
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  // Handle touch for mobile
  const handleTouch = (id: number) => {
    setTouchedId(touchedId === id ? null : id);
  };

  return (
    <section
      id="portfolio"
      ref={sectionRef}
      className="relative w-full py-16 sm:py-20 md:py-24 lg:py-32"
    >
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[var(--lime)]/5 to-transparent pointer-events-none" />

      <div className="w-full px-4 sm:px-6 lg:px-12">
        {/* Header */}
        <div className="text-center mb-10 sm:mb-16">
          <p className="text-[var(--lime)] text-xs sm:text-sm tracking-[0.2em] sm:tracking-[0.3em] uppercase mb-3 sm:mb-4">
            My Work
          </p>
          <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold font-['Bricolage_Grotesque'] text-[var(--white)] mb-4 sm:mb-6">
            Featured <span className="text-gradient">Projects</span>
          </h2>
          <p className="text-[var(--gray)] text-sm sm:text-base max-w-2xl mx-auto px-4 sm:px-0">
            A selection of my recent work, showcasing my skills in design, 
            development, and problem-solving.
          </p>
        </div>

        {/* Portfolio Grid */}
        <div
          ref={gridRef}
          className="portfolio-grid grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6 lg:gap-8"
          style={{ perspective: '1000px' }}
        >
          {projects.map((project, index) => {
            const isHovered = hoveredId === project.id;
            const isTouched = touchedId === project.id;
            const showOverlay = isHovered || isTouched;

            return (
              <div
                key={project.id}
                className={`portfolio-card group relative rounded-2xl sm:rounded-3xl overflow-hidden ${
                  index % 2 === 1 ? 'md:mt-12 lg:mt-20' : ''
                }`}
                onMouseEnter={() => setHoveredId(project.id)}
                onMouseLeave={() => setHoveredId(null)}
                onClick={() => handleTouch(project.id)}
                data-cursor-expand
              >
                {/* Image */}
                <div className="relative aspect-[4/3] overflow-hidden">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover"
                  />
                  
                  {/* Overlay */}
                  <div 
                    className={`absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent transition-opacity duration-500 ${
                      showOverlay ? 'opacity-90' : 'opacity-0'
                    }`}
                  />

                  {/* Content on hover/touch */}
                  <div 
                    className={`absolute inset-0 p-4 sm:p-6 flex flex-col justify-end transition-all duration-500 ${
                      showOverlay ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4 pointer-events-none'
                    }`}
                  >
                    <p className="text-[var(--lime)] text-xs sm:text-sm mb-1 sm:mb-2">{project.category}</p>
                    <h3 className="text-xl sm:text-2xl font-bold text-white mb-1 sm:mb-2">{project.title}</h3>
                    <p className="text-gray-300 text-xs sm:text-sm mb-3 sm:mb-4 line-clamp-2">{project.description}</p>
                    
                    {/* Tech stack */}
                    <div className="flex flex-wrap gap-1.5 sm:gap-2 mb-3 sm:mb-4">
                      {project.tech.map((tech, i) => (
                        <span key={i} className="px-2 sm:px-3 py-0.5 sm:py-1 rounded-full text-[10px] sm:text-xs bg-white/10 text-white">
                          {tech}
                        </span>
                      ))}
                    </div>

                    {/* Links */}
                    {/* <div className="flex gap-2 sm:gap-3">
                      <a
                        href={project.liveUrl}
                        className="flex items-center gap-1.5 sm:gap-2 px-3 sm:px-4 py-1.5 sm:py-2 bg-[var(--lime)] text-black rounded-full text-xs sm:text-sm font-medium hover:scale-105 transition-transform"
                        onClick={(e) => e.stopPropagation()}
                      >
                        <ExternalLink size={12} className="sm:w-4 sm:h-4" />
                        Live Demo
                      </a>
                      <a
                        href={project.githubUrl}
                        className="flex items-center gap-1.5 sm:gap-2 px-3 sm:px-4 py-1.5 sm:py-2 border border-white/20 text-white rounded-full text-xs sm:text-sm hover:bg-white/10 transition-colors"
                        onClick={(e) => e.stopPropagation()}
                      >
                        <Github size={12} className="sm:w-4 sm:h-4" />
                        Code
                      </a>
                    </div> */}
                  </div>
                </div>

                {/* Default title (visible when not hovered) */}
                <div 
                  className={`absolute bottom-0 left-0 right-0 p-4 sm:p-6 bg-gradient-to-t from-black to-transparent transition-opacity duration-500 ${
                    showOverlay ? 'opacity-0' : 'opacity-100'
                  }`}
                >
                  <p className="text-[var(--lime)] text-xs sm:text-sm">{project.category}</p>
                  <h3 className="text-lg sm:text-xl font-bold text-white">{project.title}</h3>
                </div>
              </div>
            );
          })}
        </div>

        {/* View All Button */}
        <div className="text-center mt-8 sm:mt-12">
          <a
            href="https://github.com/shahmeerqureshii/"
            className="inline-flex items-center gap-2 px-6 sm:px-8 py-3 sm:py-4 border border-[var(--lime)] text-[var(--lime)] rounded-full text-sm sm:text-base hover:bg-[var(--lime)] hover:text-black transition-all duration-300" 
            data-cursor-expand target="_blank"
          >
            View All Projects
            <ArrowRight size={16} className="sm:w-[18px] sm:h-[18px]" />
          </a>
        </div>
      </div>
    </section>
  );
}
