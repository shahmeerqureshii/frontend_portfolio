import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Mail, Phone, MapPin, Send, Instagram, Linkedin, Github, Briefcase } from 'lucide-react';
import { SiWhatsapp } from '@icons-pack/react-simple-icons';
gsap.registerPlugin(ScrollTrigger);

const contactInfo = [
  {
    icon: Phone,
    label: 'Phone',
    value: '+92 3390103179',
    href: 'tel:+923390103179',
  },
  {
    icon: Mail,
    label: 'Email',
    value: 'devshahmeer8@gmail.com',
    href: 'mailto:devshahmeer8@gmail.com',
  },
  {
    icon: MapPin,
    label: 'Location',
    value: 'Pakistan',
    href: '#',
  },
];

const socialLinks = [
  {
    icon: Instagram,
    label: 'Instagram',
    value: '__karasahin',
    href: 'https://instagram.com/__karasahin',
    color: '#E4405F',
  },
  {
    icon: Briefcase,
    label: 'Fiverr',
    value: 'shahmeer_01',
    href: 'https://fiverr.com/shahmeer_01',
    color: '#1DBF73',
  },
  {
    icon: SiWhatsapp,
    label: 'WhatsApp',
    value: 'Shahmeer Sohail',
    href: 'https://wa.me/9232558987',
    color: '#25D366',
  },
  {
    icon: Linkedin,
    label: 'LinkedIn',
    value: 'Shahmeer Visuals',
    href: 'https://linkedin.com/in/shahmeersohailvisuals/',
    color: '#0A66C2',
  },
  {
    icon: Github,
    label: 'GitHub',
    value: 'shahmeerqureshii',
    href: 'https://github.com/shahmeerqureshii/',
    color: '#333',
  },
];

export default function Contact() {
  const sectionRef = useRef<HTMLElement>(null);
  const formRef = useRef<HTMLFormElement>(null);
  const [formState, setFormState] = useState({
    name: '',
    email: '',
    message: '',
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.contact-item',
        { y: 50, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.8,
          stagger: 0.1,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 60%',
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate form submission
    await new Promise((resolve) => setTimeout(resolve, 1500));
    
    setIsSubmitting(false);
    setIsSubmitted(true);
    setFormState({ name: '', email: '', message: '' });
    
    // Reset success message after 3 seconds
    setTimeout(() => setIsSubmitted(false), 3000);
  };

  return (
    <section
      id="contact"
      ref={sectionRef}
      className="relative w-full py-16 sm:py-20 md:py-24 lg:py-32"
    >
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[var(--lime)]/5 to-transparent pointer-events-none" />

      <div className="w-full px-4 sm:px-6 lg:px-12">
        {/* Header */}
        <div className="text-center mb-10 sm:mb-16">
          <p className="text-[var(--lime)] text-xs sm:text-sm tracking-[0.2em] sm:tracking-[0.3em] uppercase mb-3 sm:mb-4">
            Get In Touch
          </p>
          <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold font-['Bricolage_Grotesque'] text-[var(--white)] mb-4 sm:mb-6">
            Let's <span className="text-gradient">Work Together</span>
          </h2>
          <p className="text-[var(--gray)] text-sm sm:text-base max-w-2xl mx-auto px-4 sm:px-0">
            Have a project in mind? Let's create something amazing together. 
            Reach out and let's discuss your ideas.
          </p>
        </div>

        <div className="contact-grid grid lg:grid-cols-2 gap-8 lg:gap-12 xl:gap-20">
          {/* Contact Info */}
          <div className="space-y-6 sm:space-y-8">
            {/* Direct Contact */}
            <div className="contact-item">
              <h3 className="text-lg sm:text-xl font-bold text-[var(--white)] mb-3 sm:mb-4">
                Contact Information
              </h3>
              <div className="space-y-3 sm:space-y-4">
                {contactInfo.map((item) => (
                  <a
                    key={item.label}
                    href={item.href}
                    target="_blank"
                    className="flex items-center gap-3 sm:gap-4 p-3 sm:p-4 glass rounded-xl hover:bg-[var(--lime)]/10 transition-colors duration-300 group"
                    data-cursor-expand
                  >
                    <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-lg sm:rounded-xl bg-[var(--lime)]/20 flex items-center justify-center group-hover:bg-[var(--lime)] transition-colors duration-300 flex-shrink-0">
                      <item.icon className="text-[var(--lime)] group-hover:text-black transition-colors duration-300" size={18} />
                    </div>
                    <div className="min-w-0">
                      <p className="text-[var(--gray)] text-xs sm:text-sm">{item.label}</p>
                      <p className="text-[var(--white)] font-medium text-sm sm:text-base truncate">{item.value}</p>
                    </div>
                  </a>
                ))}
              </div>
            </div>

            {/* Social Links */}
            <div className="contact-item">
              <h3 className="text-lg sm:text-xl font-bold text-[var(--white)] mb-3 sm:mb-4">
                Connect With Me
              </h3>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 sm:gap-3">
                {socialLinks.map((social) => (
                  <a
                    key={social.label}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 sm:gap-3 p-2.5 sm:p-3 glass rounded-xl hover:bg-white/10 transition-all duration-300 group"
                    data-cursor-expand
                  >
                    <social.icon 
                      className="transition-colors duration-300 flex-shrink-0" 
                      size={16} 
                      style={{ color: social.color }}
                    />
                    <div className="min-w-0">
                      <p className="text-[var(--gray)] text-[10px] sm:text-xs">{social.label}</p>
                      <p className="text-[var(--white)] text-xs sm:text-sm font-medium truncate">{social.value}</p>
                    </div>
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="contact-item">
            <form
              ref={formRef}
              onSubmit={handleSubmit}
              className="glass rounded-xl sm:rounded-2xl p-4 sm:p-6 lg:p-8">
              <h3 className="text-lg sm:text-xl font-bold text-[var(--white)] mb-4 sm:mb-6">
                Send a Message
              </h3>

              <div className="space-y-4 sm:space-y-6">
                {/* Name Input */}
                <div className="relative">
                  <label className="block text-[var(--gray)] text-xs sm:text-sm mb-1.5 sm:mb-2">
                    Your Name
                  </label>
                  <input
                    type="text"
                    value={formState.name}
                    onChange={(e) => setFormState({ ...formState, name: e.target.value })}
                    required
                    className="w-full px-3 sm:px-4 py-2.5 sm:py-3 bg-white/5 border border-[var(--border-color)] rounded-lg sm:rounded-xl text-[var(--white)] text-sm sm:text-base placeholder:text-[var(--gray)]/50 focus:border-[var(--lime)] transition-colors duration-300"
                    placeholder="John Doe"
                  />
                </div>

                {/* Email Input */}
                <div className="relative">
                  <label className="block text-[var(--gray)] text-xs sm:text-sm mb-1.5 sm:mb-2">
                    Your Email
                  </label>
                  <input
                    type="email"
                    value={formState.email}
                    onChange={(e) => setFormState({ ...formState, email: e.target.value })}
                    required
                    className="w-full px-3 sm:px-4 py-2.5 sm:py-3 bg-white/5 border border-[var(--border-color)] rounded-lg sm:rounded-xl text-[var(--white)] text-sm sm:text-base placeholder:text-[var(--gray)]/50 focus:border-[var(--lime)] transition-colors duration-300"
                    placeholder="someone@example.com"
                  />
                </div>

                {/* Message Input */}
                <div className="relative">
                  <label className="block text-[var(--gray)] text-xs sm:text-sm mb-1.5 sm:mb-2">
                    Your Message
                  </label>
                  <textarea
                    value={formState.message}
                    onChange={(e) => setFormState({ ...formState, message: e.target.value })}
                    required
                    rows={4}
                    className="w-full px-3 sm:px-4 py-2.5 sm:py-3 bg-white/5 border border-[var(--border-color)] rounded-lg sm:rounded-xl text-[var(--white)] text-sm sm:text-base placeholder:text-[var(--gray)]/50 focus:border-[var(--lime)] transition-colors duration-300 resize-none"
                    placeholder="Tell me about your project..."
                  />
                </div>

                {/* Submit Button */}
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className={`w-full py-3 sm:py-4 rounded-lg sm:rounded-xl font-medium flex items-center justify-center gap-2 transition-all duration-300 text-sm sm:text-base ${
                    isSubmitted
                      ? 'bg-green-500 text-white'
                      : 'bg-[var(--lime)] text-black hover:scale-[1.02]'
                  }`}
                  data-cursor-expand
                >
                  {isSubmitting ? (
                    <div className="w-4 h-4 sm:w-5 sm:h-5 border-2 border-black/30 border-t-black rounded-full animate-spin" />
                  ) : isSubmitted ? (
                    <>Message Sent!</>
                  ) : (
                    <>
                      Send Message
                      <Send size={16} className="sm:w-[18px] sm:h-[18px]" />
                    </>
                  )}
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
