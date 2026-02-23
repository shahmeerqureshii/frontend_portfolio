import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Code2, Palette, Zap, Globe } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const stats = [
  { value: '35+', label: 'Projects Completed' },
  { value: '20+', label: 'Happy Clients' },
  { value: '2+', label: 'Years' },
  { value: '100%', label: 'Satisfaction' },
];

const skills = [
  { icon: Code2, title: 'Clean Code', desc: 'Maintainable, scalable code' },
  { icon: Palette, title: 'UI/UX Design', desc: 'Beautiful interfaces' },
  { icon: Zap, title: 'Performance', desc: 'Speed & efficiency' },
  { icon: Globe, title: 'Responsive', desc: 'All devices' },
];

export default function About() {
  const sectionRef = useRef<HTMLElement>(null);
  const imageRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const statsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Image reveal animation
      gsap.fromTo(
        imageRef.current,
        { clipPath: 'polygon(0 0, 0 0, 0 100%, 0 100%)' },
        {
          clipPath: 'polygon(0 0, 100% 0, 100% 100%, 0 100%)',
          duration: 1.2,
          ease: 'expo.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 60%',
          },
        }
      );

      // Content animation
      gsap.fromTo(
        contentRef.current?.querySelectorAll('.animate-item') || [],
        { y: 30, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.8,
          stagger: 0.1,
          ease: 'back.out(1.7)',
          scrollTrigger: {
            trigger: contentRef.current,
            start: 'top 70%',
          },
        }
      );

      // Stats counter animation
      gsap.fromTo(
        statsRef.current?.querySelectorAll('.stat-item') || [],
        { y: 50, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.6,
          stagger: 0.1,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: statsRef.current,
            start: 'top 80%',
          },
        }
      );

      // Image scale on scroll - only on non-touch devices
      const isTouch = window.matchMedia('(pointer: coarse)').matches;
      if (!isTouch) {
        const imgElement = imageRef.current?.querySelector('img');
        if (imgElement) {
          gsap.to(imgElement, {
            scale: 1.1,
            ease: 'none',
            scrollTrigger: {
              trigger: sectionRef.current,
              start: 'top bottom',
              end: 'bottom top',
              scrub: true,
            },
          });
        }
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="about"
      ref={sectionRef}
      className="relative w-full py-16 sm:py-20 md:py-24 lg:py-32"
    >
      <div className="w-full px-4 sm:px-6 lg:px-12">
        <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 xl:gap-20 items-center">
          {/* Image */}
          <div ref={imageRef} className="relative mx-auto lg:mx-0 max-w-sm lg:max-w-none">
            <div className="relative aspect-[4/5] rounded-2xl sm:rounded-3xl overflow-hidden">
              <img
                src="/hero-portrait.jpg"
                alt="About Shahmeer"
                className="w-full h-full object-cover"
              />
              {/* Overlay gradient */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
            </div>

            {/* Experience badge - adjusted for mobile */}
            <div className="absolute -bottom-4 -right-4 sm:-bottom-6 sm:-right-6 glass rounded-xl sm:rounded-2xl p-4 sm:p-6">
              <p className="text-3xl sm:text-4xl font-bold text-[var(--lime)]">2+</p>
              <p className="text-[var(--gray)] text-xs sm:text-sm">Years of<br />Experience</p>
            </div>

            {/* Decorative elements */}
            <div className="absolute -top-3 -left-3 sm:-top-4 sm:-left-4 w-16 h-16 sm:w-24 sm:h-24 border-2 border-[var(--lime)]/30 rounded-full" />
            <div className="absolute -bottom-6 left-1/4 w-12 h-12 sm:w-16 sm:h-16 bg-[var(--lime)]/10 rounded-full blur-xl" />
          </div>

          {/* Content */}
          <div ref={contentRef}>
            <p className="animate-item text-[var(--lime)] text-xs sm:text-sm tracking-[0.2em] sm:tracking-[0.3em] uppercase mb-3 sm:mb-4">
              About Me
            </p>
            <h2 className="animate-item text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold font-['Bricolage_Grotesque'] text-[var(--white)] mb-4 sm:mb-6">
              Crafting Digital<br />
              <span className="text-gradient">Experiences</span>
            </h2>
            <p className="animate-item text-[var(--gray)] text-sm sm:text-base lg:text-lg leading-relaxed mb-4 sm:mb-6">
              I'm Shahmeer Sohail, a passionate front-end developer with over 2+ years of experience 
              in creating stunning web applications. I specialize in React & Next.js, and modern 
              JavaScript frameworks, bringing designs to life with clean, efficient code.
            </p>
            <p className="animate-item text-[var(--gray)] text-sm sm:text-base leading-relaxed mb-6 sm:mb-8">
              My journey in web development started with a curiosity for how things work on the internet. 
              Today, I've had the privilege of working with clients from around the world, helping them 
              build their digital presence with modern, responsive, and user-friendly websites.
            </p>

            {/* Skills Grid - 2x2 on mobile */}
            <div className="animate-item grid grid-cols-2 gap-3 sm:gap-4 mb-6 sm:mb-8">
              {skills.map((skill, index) => (
                <div
                  key={index}
                  className="glass rounded-lg sm:rounded-xl p-3 sm:p-4 hover:bg-[var(--lime)]/10 transition-colors duration-300 group"
                >
                  <skill.icon className="text-[var(--lime)] mb-2 w-5 h-5 sm:w-6 sm:h-6 group-hover:scale-110 transition-transform duration-300" />
                  <h4 className="text-[var(--white)] font-medium text-sm sm:text-base mb-0.5 sm:mb-1">{skill.title}</h4>
                  <p className="text-[var(--gray)] text-xs sm:text-sm">{skill.desc}</p>
                </div>
              ))}
            </div>

            {/* CTA */}
            <a
              href="#contact"
              className="animate-item inline-flex items-center gap-2 px-6 sm:px-8 py-3 sm:py-4 border border-[var(--lime)] text-[var(--lime)] rounded-full text-sm sm:text-base hover:bg-[var(--lime)] hover:text-black transition-all duration-300"
              data-cursor-expand
            >
              Contact Now
              <span className="w-1.5 h-1.5 sm:w-2 sm:h-2 bg-current rounded-full" />
            </a>
          </div>
        </div>

        {/* Stats - 2x2 grid on mobile */}
        <div
          ref={statsRef}
          className="stats-grid grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4 lg:gap-6 mt-12 sm:mt-16 lg:mt-20"
        >
          {stats.map((stat, index) => (
            <div
              key={index}
              className="stat-item glass rounded-xl sm:rounded-2xl p-4 sm:p-6 text-center hover:bg-[var(--lime)]/10 transition-colors duration-300"
            >
              <p className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-[var(--lime)] mb-1 sm:mb-2">{stat.value}</p>
              <p className="text-[var(--gray)] text-xs sm:text-sm">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
