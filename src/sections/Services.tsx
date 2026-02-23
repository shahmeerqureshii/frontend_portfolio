import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Paintbrush, Code, Wrench, ArrowRight } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const services = [
  {
    id: 'design',
    icon: Paintbrush,
    title: 'Web Design',
    description: 'I create beautiful, modern, and user-centric designs that capture your brand essence and engage your audience effectively.',
    features: ['UI/UX Design', 'Wireframing', 'Prototyping', 'Design Systems'],
    color: '#d1e29d',
  },
  {
    id: 'development',
    icon: Code,
    title: 'Development',
    description: 'Building fast, responsive, and scalable web applications using cutting-edge technologies and best practices.',
    features: ['JavaScript', 'React.js', 'Next.js', 'TypeScript', 'Responsive'],
    color: '#60a5fa',
  },
  {
    id: 'maintenance',
    icon: Wrench,
    title: 'Maintenance',
    description: 'Keeping your website secure, up-to-date, and running smoothly with ongoing support and maintenance.',
    features: ['Regular Updates', 'Security', 'Backups', '24/7 Support'],
    color: '#a78bfa',
  },
];

export default function Services() {
  const sectionRef = useRef<HTMLElement>(null);
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        containerRef.current,
        { y: 100, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.8,
          ease: 'expo.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 70%',
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  // Handle click for mobile (tap to expand)
  const handleClick = (index: number) => {
    setActiveIndex(activeIndex === index ? null : index);
  };

  return (
    <section
      id="services"
      ref={sectionRef}
      className="relative w-full py-16 sm:py-20 md:py-24 lg:py-32"
    >
      {/* Background decoration */}
      <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-[var(--lime)]/5 to-transparent pointer-events-none" />

      <div className="w-full px-4 sm:px-6 lg:px-12">
        {/* Header */}
        <div className="text-center mb-10 sm:mb-16">
          <p className="text-[var(--lime)] text-xs sm:text-sm tracking-[0.2em] sm:tracking-[0.3em] uppercase mb-3 sm:mb-4">
            What I Do
          </p>
          <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold font-['Bricolage_Grotesque'] text-[var(--white)] mb-4 sm:mb-6">
            My <span className="text-gradient">Services</span>
          </h2>
          <p className="text-[var(--gray)] text-sm sm:text-base max-w-2xl mx-auto px-4 sm:px-0">
            I offer comprehensive web development services to help businesses 
            establish a strong online presence and achieve their goals.
          </p>
        </div>

        {/* Services Accordion */}
        <div ref={containerRef} className="space-y-3 sm:space-y-4">
          {services.map((service, index) => {
            const isActive = activeIndex === index;
            const Icon = service.icon;

            return (
              <div
                key={service.id}
                className={`service-item relative overflow-hidden rounded-xl sm:rounded-2xl border border-[var(--border-color)] transition-all duration-500 cursor-pointer ${
                  isActive ? 'bg-[var(--lime)]/5 active' : 'bg-transparent hover:bg-white/5'
                }`}
                style={{
                  height: isActive ? 'auto' : 'auto',
                  minHeight: isActive ? '200px' : '70px',
                }}
                onMouseEnter={() => window.innerWidth >= 768 && setActiveIndex(index)}
                onMouseLeave={() => window.innerWidth >= 768 && setActiveIndex(null)}
                onClick={() => handleClick(index)}
                data-cursor-expand
              >
                <div className="p-4 sm:p-6 lg:p-8 h-full flex flex-col">
                  {/* Header Row */}
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3 sm:gap-4">
                      <div
                        className="w-10 h-10 sm:w-12 sm:h-12 rounded-lg sm:rounded-xl flex items-center justify-center transition-all duration-500 flex-shrink-0"
                        style={{
                          backgroundColor: isActive ? service.color : 'rgba(255,255,255,0.1)',
                          transform: isActive ? 'rotate(360deg)' : 'rotate(0deg)',
                        }}
                      >
                        <Icon
                          size={20}
                          className="transition-colors duration-300 sm:w-6 sm:h-6"
                          style={{ color: isActive ? '#000' : service.color }}
                        />
                      </div>
                      <h3 className="text-lg sm:text-2xl lg:text-3xl font-bold font-['Bricolage_Grotesque'] text-[var(--white)]">
                        {service.title}
                      </h3>
                    </div>
                    <div
                      className={`w-8 h-8 sm:w-10 sm:h-10 rounded-full border border-[var(--white)]/20 flex items-center justify-center transition-all duration-300 flex-shrink-0 ${
                        isActive ? 'bg-[var(--lime)] border-[var(--lime)] rotate-45' : ''
                      }`}
                    >
                      <ArrowRight
                        size={16}
                        className={`transition-colors duration-300 sm:w-[18px] sm:h-[18px] ${
                          isActive ? 'text-black' : 'text-[var(--white)]'
                        }`}
                      />
                    </div>
                  </div>

                  {/* Expanded Content */}
                  <div
                    className={`flex-1 mt-4 sm:mt-6 transition-all duration-500 ${
                      isActive ? 'opacity-100 translate-y-0 block' : 'opacity-0 translate-y-4 hidden pointer-events-none'
                    }`}
                  >
                    <div className="grid lg:grid-cols-2 gap-4 sm:gap-6">
                      <p className="text-[var(--gray)] text-sm sm:text-base leading-relaxed">
                        {service.description}
                      </p>
                      <div className="flex flex-wrap gap-2">
                        {service.features.map((feature, i) => (
                          <span
                            key={i}
                            className="px-3 sm:px-4 py-1.5 sm:py-2 rounded-full text-xs sm:text-sm border border-[var(--white)]/20 text-[var(--white)]"
                          >
                            {feature}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Progress bar */}
                  <div
                    className={`absolute bottom-0 left-0 h-0.5 sm:h-1 transition-all duration-500 ${
                      isActive ? 'w-full' : 'w-0'
                    }`}
                    style={{ backgroundColor: service.color }}
                  />
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
