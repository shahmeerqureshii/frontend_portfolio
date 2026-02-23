import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const skillCategories = [
  {
    name: 'Frontend',
    skills: [
      { name: 'React', level: 95 },
      { name: 'Next.js', level: 90 },
      { name: 'TypeScript', level: 88 },
      { name: 'Tailwind CSS', level: 92 },
      { name: 'GSAP (Learning)', level: 85 },
    ],
  },

  {
    name: 'Tools',
    skills: [
      { name: 'Git', level: 90 },
      { name: 'Figma', level: 85 },
      { name: 'VS Code', level: 95 },
    ],
  },
];

const techStack = [
  'React', 'Next.js', 'TypeScript', 'JavaScript', 'HTML5', 'CSS3',
  'Tailwind', 'Bootstrap', 'Figma', 'GSAP', 'React', 'Next.js',
  'TypeScript', 'JavaScript', 'HTML5', 'CSS3', 'Tailwind',
];

export default function Skills() {
  const sectionRef = useRef<HTMLElement>(null);
  const progressRefs = useRef<(HTMLDivElement | null)[]>([]);
  const orbitRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Animate progress bars
      progressRefs.current.forEach((ref) => {
        if (!ref) return;
        const level = ref.dataset.level;
        gsap.fromTo(
          ref,
          { width: '0%' },
          {
            width: `${level}%`,
            duration: 1.5,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: ref,
              start: 'top 85%',
            },
          }
        );
      });

      // Orbit animation for tech stack - only on non-touch devices
      const isTouch = window.matchMedia('(pointer: coarse)').matches;
      if (!isTouch && orbitRef.current) {
        const items = orbitRef.current.querySelectorAll('.orbit-item');
        items.forEach((item, index) => {
          gsap.to(item, {
            rotation: 360,
            duration: 20 + index * 5,
            repeat: -1,
            ease: 'none',
            transformOrigin: 'center center',
          });
        });
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="skills"
      ref={sectionRef}
      className="relative w-full py-16 sm:py-20 md:py-24 lg:py-32 overflow-hidden"
    >
      {/* Background decoration */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[400px] h-[400px] sm:w-[600px] sm:h-[600px] lg:w-[800px] lg:h-[800px] bg-[var(--lime)]/5 rounded-full blur-3xl pointer-events-none" />

      <div className="w-full px-4 sm:px-6 lg:px-12">
        {/* Header */}
        <div className="text-center mb-10 sm:mb-16">
          <p className="text-[var(--lime)] text-xs sm:text-sm tracking-[0.2em] sm:tracking-[0.3em] uppercase mb-3 sm:mb-4">
            My Expertise
          </p>
          <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold font-['Bricolage_Grotesque'] text-[var(--white)] mb-4 sm:mb-6">
            Skills & <span className="text-gradient">Technologies</span>
          </h2>
          <p className="text-[var(--gray)] text-sm sm:text-base max-w-2xl mx-auto px-4 sm:px-0">
            Constantly learning and adapting to new technologies to deliver 
            the best solutions for my clients.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-center">
          {/* Skills Progress Bars */}
          <div className="space-y-4 sm:space-y-6 lg:space-y-8">
            {skillCategories.map((category, catIndex) => (
              <div key={category.name} className="glass rounded-xl sm:rounded-2xl p-4 sm:p-6">
                <h3 className="text-lg sm:text-xl font-bold text-[var(--white)] mb-3 sm:mb-4 flex items-center gap-2">
                  <span className="w-1.5 h-1.5 sm:w-2 sm:h-2 bg-[var(--lime)] rounded-full" />
                  {category.name}
                </h3>
                <div className="space-y-3 sm:space-y-4">
                  {category.skills.map((skill, skillIndex) => {
                    const refIndex = catIndex * 5 + skillIndex;
                    return (
                      <div key={skill.name}>
                        <div className="flex justify-between mb-1 sm:mb-1.5">
                          <span className="text-[var(--gray)] text-xs sm:text-sm">{skill.name}</span>
                          <span className="text-[var(--lime)] text-xs sm:text-sm">{skill.level}%</span>
                        </div>
                        <div className="h-1.5 sm:h-2 bg-white/10 rounded-full overflow-hidden">
                          <div
                            ref={(el) => { progressRefs.current[refIndex] = el; }}
                            data-level={skill.level}
                            className="h-full bg-gradient-to-r from-[var(--lime)] to-[var(--lime)]/70 rounded-full"
                            style={{ width: '0%' }}
                          />
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>

          {/* Tech Stack Orbit */}
          <div className="relative flex items-center justify-center mt-8 lg:mt-0">
            <div 
              ref={orbitRef} 
              className="skills-orbit relative w-[280px] h-[280px] sm:w-[350px] sm:h-[350px] md:w-[400px] md:h-[400px] lg:w-[450px] lg:h-[450px]"
            >
              {/* Center */}
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-20 h-20 sm:w-24 sm:h-24 lg:w-32 lg:h-32 rounded-full bg-[var(--lime)]/20 flex items-center justify-center">
                <span className="text-[var(--lime)] font-bold text-sm sm:text-base lg:text-lg">TECH STACK</span>
              </div>

              {/* Orbit rings */}
              <div className="absolute inset-6 sm:inset-8 border border-[var(--lime)]/20 rounded-full" />
              <div className="absolute inset-12 sm:inset-16 border border-[var(--lime)]/10 rounded-full" />
              <div className="absolute inset-16 sm:inset-24 border border-[var(--lime)]/5 rounded-full" />

              {/* Tech items */}
              {techStack.map((tech, index) => {
                const angle = (index / techStack.length) * 360;
                const radius = 100 + (index % 3) * 30;
                const x = Math.cos((angle * Math.PI) / 180) * radius;
                const y = Math.sin((angle * Math.PI) / 180) * radius;

                return (
                  <div
                    key={tech}
                    className="orbit-item absolute top-1/2 left-1/2"
                    style={{
                      transform: `translate(calc(-50% + ${x}px), calc(-50% + ${y}px))`,
                    }}
                  >
                    <span className="px-2 sm:px-3 py-1 sm:py-1.5 glass rounded-full text-[10px] sm:text-xs text-[var(--white)] whitespace-nowrap hover:bg-[var(--lime)]/20 hover:text-[var(--lime)] transition-colors duration-300">
                      {tech}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}