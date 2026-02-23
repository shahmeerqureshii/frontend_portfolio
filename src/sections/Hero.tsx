import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ArrowDown, Github, Linkedin, Twitter } from 'lucide-react';

export default function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  const imageRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const subtitleRef = useRef<HTMLHeadingElement>(null);
  const nameRef = useRef<HTMLParagraphElement>(null);
  const descRef = useRef<HTMLParagraphElement>(null);
  const ctaRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Timeline for entrance animations
      const tl = gsap.timeline({ defaults: { ease: 'expo.out' } });

      // Image reveal with clip-path
      tl.fromTo(
        imageRef.current,
        { clipPath: 'circle(0% at 50% 50%)', scale: 1.2 },
        { clipPath: 'circle(100% at 50% 50%)', scale: 1, duration: 1.4 }
      );

      // Title animation - split characters
      if (titleRef.current) {
        const chars = titleRef.current.innerText.split('');
        titleRef.current.innerHTML = chars
          .map((char) => `<span class="inline-block">${char === ' ' ? '&nbsp;' : char}</span>`)
          .join('');

        tl.fromTo(
          titleRef.current.querySelectorAll('span'),
          { y: '100%', opacity: 0 },
          { y: '0%', opacity: 1, duration: 1, stagger: 0.03 },
          '-=1'
        );
      }

      // Subtitle animation
      if (subtitleRef.current) {
        const chars = subtitleRef.current.innerText.split('');
        subtitleRef.current.innerHTML = chars
          .map((char) => `<span class="inline-block">${char === ' ' ? '&nbsp;' : char}</span>`)
          .join('');

        tl.fromTo(
          subtitleRef.current,
          { y: 30, opacity: 0 },
          { y: 0, opacity: 1, duration: 1 },
          '-=0.8'
        );
      }

      // Name and description
      tl.fromTo(
        nameRef.current,
        { x: -50, opacity: 0 },
        { x: 0, opacity: 1, duration: 0.8 },
        '-=0.6'
      );

      tl.fromTo(
        descRef.current,
        { y: 30, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.8 },
        '-=0.5'
      );

      // CTA buttons
      tl.fromTo(
        ctaRef.current,
        { y: 30, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.8 },
        '-=0.4'
      );

      // Parallax on scroll - only on non-touch devices
      const isTouch = window.matchMedia('(pointer: coarse)').matches;
      if (!isTouch) {
        gsap.to(imageRef.current, {
          y: 200,
          ease: 'none',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top top',
            end: 'bottom top',
            scrub: true,
          },
        });
      }

    }, sectionRef);

    return () => ctx.revert();
  }, []);

  // 3D tilte effect on image - only on non-touch devices
  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const isTouch = window.matchMedia('(pointer: coarse)').matches;
    if (isTouch || !imageRef.current) return;

    const rect = imageRef.current.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;

    gsap.to(imageRef.current, {
      rotateY: x * 10,
      rotateX: -y * 10,
      duration: 0.5,
      ease: 'power2.out',
    });
  };

  const handleMouseLeave = () => {
    if (!imageRef.current) return;
    gsap.to(imageRef.current, {
      rotateY: 0,
      rotateX: 0,
      duration: 0.5,
      ease: 'power2.out',
    });
  };

  return (
    <section
      id="home"
      ref={sectionRef}
      className="hero-section relative min-h-screen w-full flex items-center justify-center overflow-hidden pt-20 md:pt-24 lg:pt-20"
    >
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-b from-[var(--lime)]/5 via-transparent to-transparent" />

      {/* Floating elements - hidden on small mobile */}
      <div className="hidden sm:block absolute top-1/4 left-4 lg:left-10 w-12 h-12 lg:w-20 lg:h-20 border border-[var(--lime)]/20 rounded-full animate-float" />
      <div className="hidden sm:block absolute bottom-1/4 right-8 lg:right-20 w-20 h-20 lg:w-32 lg:h-32 border border-[var(--lime)]/10 rounded-full animate-float" style={{ animationDelay: '2s' }} />
      <div className="hidden sm:block absolute top-1/3 right-1/4 w-3 h-3 lg:w-4 lg:h-4 bg-[var(--lime)]/30 rounded-full animate-pulse" />

      <div className="w-full px-4 sm:px-6 lg:px-12 py-12 md:py-16 lg:py-20">
        <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-center">
          {/* Left Content */}
          <div className="order-2 lg:order-1 text-center lg:text-left">
            {/* Name */}
            <p
              ref={nameRef}
              className="text-[var(--lime)] text-xs sm:text-sm tracking-[0.2em] sm:tracking-[0.3em] uppercase mb-3 sm:mb-4"
            >
              Shahmeer Sohail
            </p>

            {/* Main Title */}
            <div className="overflow-hidden mb-1 sm:mb-2">
              <h1
                ref={titleRef}
                className="hero-title text-4xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl font-bold font-['Bricolage_Grotesque'] text-[var(--white)] leading-none">FRONT-END</h1>
            </div>
            <div className="overflow-hidden mb-4 sm:mb-6">
              <h2
                ref={subtitleRef}
                className="hero-subtitle text-4xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl font-bold font-['Bricolage_Grotesque'] text-gradient leading-none">DEVELOPER</h2>
            </div>

            {/* Description */}
            <p
              ref={descRef}
              className="text-[var(--gray)] text-sm sm:text-base lg:text-lg max-w-md mx-auto lg:mx-0 mb-6 sm:mb-8 px-4 sm:px-0"
            >
              I craft beautiful, responsive, and user-friendly web experiences
              with modern technologies and clean code.
            </p>

            {/* CTA Buttons */}
            <div ref={ctaRef} className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center lg:justify-start">
              <a
                href="#contact"
                className="px-6 sm:px-8 py-3 sm:py-4 bg-[var(--lime)] text-black rounded-full font-medium text-sm sm:text-base hover:scale-105"
                data-cursor-expand
              >
                Hire Me
              </a>
              <a
                href="#portfolio"
                className="px-6 sm:px-8 py-3 sm:py-4 border border-[var(--white)]/20 text-[var(--white)] rounded-full font-medium text-sm sm:text-base hover:scale-105"
                data-cursor-expand
              >
                View Work
              </a>
            </div>

            {/* Social Links */}
            <div className="flex gap-3 sm:gap-4 mt-6 sm:mt-8 justify-center lg:justify-start relative z-50">
              <a
                href="https://github.com/shahmeerqureshii/"
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 sm:w-10 sm:h-10 rounded-full border border-[var(--white)]/20 flex items-center justify-center text-[var(--gray)] hover:text-[var(--lime)] hover:border-[var(--lime)] transition-all duration-300"
                data-cursor-expand
              >
                <Github size={16} className="sm:w-[18px] sm:h-[18px]" />
              </a>
              <a
                href="https://www.linkedin.com/in/shahmeersohailvisuals/"
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 sm:w-10 sm:h-10 rounded-full border border-[var(--white)]/20 flex items-center justify-center text-[var(--gray)] hover:text-[var(--lime)] hover:border-[var(--lime)] transition-all duration-300"
                data-cursor-expand
              >
                <Linkedin size={16} className="sm:w-[18px] sm:h-[18px]" />
              </a>
              <a
                href="https://twitter.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 sm:w-10 sm:h-10 rounded-full border border-[var(--white)]/20 flex items-center justify-center text-[var(--gray)] hover:text-[var(--lime)] hover:border-[var(--lime)] transition-all duration-300"
                data-cursor-expand
              >
                <Twitter size={16} className="sm:w-[18px] sm:h-[18px]" />
              </a>
            </div>
          </div>

          {/* Right Content - Image */}
          <div className="order-1 lg:order-2 flex justify-center">
            <div
              ref={imageRef}
              onMouseMove={handleMouseMove}
              onMouseLeave={handleMouseLeave}
              className="hero-image relative w-56 h-56 sm:w-72 sm:h-72 md:w-80 md:h-80 lg:w-[450px] lg:h-[450px] xl:w-[500px] xl:h-[500px]"
              style={{ perspective: '1000px', transformStyle: 'preserve-3d' }}
            >
              {/* Glow effect */}
              <div className="absolute inset-0 bg-[var(--lime)]/20 rounded-full blur-3xl scale-75" />

              {/* Image */}
              <img
                src="/hero-portrait.jpg"
                alt="Shahmeer Sohail"
                className="w-full h-full object-cover rounded-2xl sm:rounded-3xl"
              />

              {/* Floating badge - adjusted for mobile */}
              <div className="absolute -bottom-3 -left-3 sm:-bottom-4 sm:-left-4 glass rounded-xl sm:rounded-2xl px-4 py-3 sm:px-6 sm:py-4 animate-bounce-subtle">
                <p className="text-[var(--lime)] text-xl sm:text-2xl lg:text-3xl font-bold">2+</p>
                <p className="text-[var(--gray)] text-xs sm:text-sm">Years Exp.</p>
              </div>

              {/* Tech stack badge - adjusted for mobile */}
              <div className="absolute -top-3 -right-3 sm:-top-4 sm:-right-4 glass rounded-xl sm:rounded-2xl px-3 py-2 sm:px-4 sm:py-3 animate-float">
                <div className="flex gap-1.5 sm:gap-2">
                  <span className="w-2.5 h-2.5 sm:w-3 sm:h-3 rounded-full bg-blue-500" />
                  <span className="w-2.5 h-2.5 sm:w-3 sm:h-3 rounded-full bg-cyan-400" />
                  <span className="w-2.5 h-2.5 sm:w-3 sm:h-3 rounded-full bg-yellow-400" />
                </div>
                <p className="text-[var(--gray)] text-[10px] sm:text-xs mt-1 sm:mt-2">React & Next.js</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll indicator - hidden on small mobile */}
      <div className="scroll-indicator hidden sm:flex absolute bottom-6 sm:bottom-8 left-1/2 -translate-x-1/2 flex-col items-center gap-2">
        <span className="text-[var(--gray)] text-xs tracking-widest">SCROLL</span>
        <ArrowDown className="text-[var(--lime)] animate-bounce" size={18} />
      </div>
    </section>
  );
}