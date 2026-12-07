import React, { useState, useEffect, useRef } from 'react';
import {
  Briefcase,
  GraduationCap,
  Award,
  CheckCircle2,
  Mail,
  Phone,
  MapPin,
  Download,
  ArrowUpRight,
  ChevronUp,
  Menu,
  X,
  Users,
  Target,
  CalendarCheck,
  TrendingUp,
  MessageSquare,
  Lightbulb,
  ShieldCheck,
  Building2,
  Compass,
  Layers,
  Copy,
  Check,
  Printer,
  FileText,
  Send,
  AlertCircle,
  Sparkles,
  UserCheck,
  Clock,
  Cpu,
  Trophy
} from 'lucide-react';

interface SectionRevealProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
}

const SectionReveal: React.FC<SectionRevealProps> = ({
  children,
  className = '',
  delay = 0
}) => {
  const [isVisible, setIsVisible] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.unobserve(entry.target);
        }
      },
      { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
    );

    if (ref.current) {
      observer.observe(ref.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      style={{ transitionDelay: `${delay}ms` }}
      className={`transition-all duration-700 ease-out ${
        isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
      } ${className}`}
    >
      {children}
    </div>
  );
};

interface ContactFormState {
  name: string;
  email: string;
  subject: string;
  message: string;
}

interface ContactFormErrors {
  name?: string;
  email?: string;
  subject?: string;
  message?: string;
}

const App: React.FC = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [showBackToTop, setShowBackToTop] = useState(false);
  const [activeSection, setActiveSection] = useState('home');
  const [resumeModalOpen, setResumeModalOpen] = useState(false);
  const [copiedField, setCopiedField] = useState<string | null>(null);
  const [portraitError, setPortraitError] = useState(false);
  const [certFilter, setCertFilter] = useState<'all' | 'business' | 'digital' | 'events'>('all');

  const [formData, setFormData] = useState<ContactFormState>({
    name: '',
    email: '',
    subject: '',
    message: ''
  });
  const [formErrors, setFormErrors] = useState<ContactFormErrors>({});
  const [formNotice, setFormNotice] = useState<string | null>(null);

  const navItems = [
    { id: 'home', label: 'Home' },
    { id: 'about', label: 'About' },
    { id: 'education', label: 'Education' },
    { id: 'skills', label: 'Skills' },
    { id: 'certifications', label: 'Certifications' },
    { id: 'interests', label: 'Interests' },
    { id: 'contact', label: 'Contact' }
  ];

  useEffect(() => {
    document.title = 'Ayush Kumar Chaudhary | Aspiring Business Analyst & Operations';

    const handleScroll = () => {
      const scrollY = window.scrollY;
      setScrolled(scrollY > 24);
      setShowBackToTop(scrollY > 450);

      const offsets = navItems.map((item) => {
        const el = document.getElementById(item.id);
        if (!el) return { id: item.id, top: Infinity };
        return { id: item.id, top: Math.abs(el.getBoundingClientRect().top - 140) };
      });

      const closest = offsets.reduce((prev, curr) =>
        curr.top < prev.top ? curr : prev
      );
      if (closest) {
        setActiveSection(closest.id);
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    setMobileMenuOpen(false);
    const element = document.getElementById(id);
    if (element) {
      const headerOffset = 80;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - headerOffset;
      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  const handleCopy = (value: string, fieldName: string) => {
    navigator.clipboard.writeText(value);
    setCopiedField(fieldName);
    setTimeout(() => setCopiedField(null), 2200);
  };

  const validateForm = (): boolean => {
    const errors: ContactFormErrors = {};
    if (!formData.name.trim() || formData.name.trim().length < 2) {
      errors.name = 'Please enter your full name (at least 2 characters).';
    }
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!formData.email.trim() || !emailRegex.test(formData.email.trim())) {
      errors.email = 'Please enter a valid email address.';
    }
    if (!formData.subject.trim() || formData.subject.trim().length < 3) {
      errors.subject = 'Please enter a brief subject for your inquiry.';
    }
    if (!formData.message.trim() || formData.message.trim().length < 15) {
      errors.message = 'Please enter a message of at least 15 characters.';
    }

    setFormErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFormNotice(null);

    if (!validateForm()) {
      return;
    }

    const recipient = 'ayushchaudhary90457@gmail.com';
    const mailSubject = encodeURIComponent(`[Portfolio Inquiry] ${formData.subject.trim()}`);
    const mailBody = encodeURIComponent(
      `Hello Ayush,\n\nMy name is ${formData.name.trim()} (${formData.email.trim()}).\n\n${formData.message.trim()}\n\nBest regards,\n${formData.name.trim()}`
    );

    setFormNotice(
      'Opening your default email client to send this message directly to ayushchaudhary90457@gmail.com...'
    );

    window.location.href = `mailto:${recipient}?subject=${mailSubject}&body=${mailBody}`;
  };

  const handlePrintResume = () => {
    window.print();
  };

  const skillCategories = [
    {
      title: 'Leadership & Strategic Influence',
      subtitle: 'Decision discipline, persuasion & executive alignment',
      icon: Target,
      skills: [
        'Decision Making',
        'Strategic Persuasion & Influence',
        'Time Management',
        'Leadership & Ownership',
        'Conflict Management & Resolution'
      ]
    },
    {
      title: 'Professional Communication',
      subtitle: 'Stakeholder clarity & interpersonal coordination',
      icon: MessageSquare,
      skills: [
        'Professional Communication',
        'Interpersonal Communication',
        'Stakeholder & Team Alignment',
        'Collaborative Problem Solving',
        'Executive Presentation & Reporting'
      ]
    },
    {
      title: 'Operations & Event Execution',
      subtitle: 'Business administration, logistics & digital awareness',
      icon: CalendarCheck,
      skills: [
        'Event Coordination & Management',
        'Business Administration Fundamentals',
        'Professional Task Execution',
        'Human Resource Fundamentals',
        'Digital Marketing & Digital Safety'
      ]
    }
  ];

  const certifications = [
    {
      title: 'Human Resource Management (HRM) Certificate',
      issuer: 'Coursera',
      group: 'business',
      category: 'Business & HR',
      description:
        'Structured training in human resource management principles, workforce coordination, and organizational behavior.',
      icon: Users
    },
    {
      title: 'Diploma Course in Human Resource Management (HRM)',
      issuer: 'Udemy',
      group: 'business',
      category: 'Business & HR',
      description:
        'Comprehensive diploma program covering talent management, employee relations, and HR operational frameworks.',
      icon: Award
    },
    {
      title: 'Introduction to Entrepreneurship',
      issuer: 'Udemy',
      group: 'business',
      category: 'Business & HR',
      description:
        'Core principles of business venture planning, opportunity assessment, and entrepreneurial execution.',
      icon: Lightbulb
    },
    {
      title: 'Time Management',
      issuer: 'Udemy',
      group: 'business',
      category: 'Business & HR',
      description:
        'Prioritization frameworks, schedule optimization, and high-efficiency task execution under deadlines.',
      icon: Clock
    },
    {
      title: 'Conflict Management and Resolution',
      issuer: 'atingi',
      group: 'business',
      category: 'Business & HR',
      description:
        'Constructive mediation, workplace negotiation, and maintaining cohesive team dynamics.',
      icon: ShieldCheck
    },
    {
      title: 'Interpersonal Communication',
      issuer: 'atingi',
      group: 'business',
      category: 'Business & HR',
      description:
        'Professional communication techniques, active listening, and cross-functional stakeholder clarity.',
      icon: MessageSquare
    },
    {
      title: 'Digital Marketing',
      issuer: 'atingi',
      group: 'digital',
      category: 'Digital & Tech',
      description:
        'Foundations of digital outreach, brand positioning, and audience engagement strategies.',
      icon: TrendingUp
    },
    {
      title: 'Digital Safety and Security',
      issuer: 'atingi',
      group: 'digital',
      category: 'Digital & Tech',
      description:
        'Best practices for information protection, secure digital workflows, and online operational hygiene.',
      icon: ShieldCheck
    },
    {
      title: 'Vibe Coding with Cero.ai (Participation Certificate)',
      issuer: 'Cero.ai',
      group: 'digital',
      category: 'Digital & Tech',
      description:
        'Hands-on participation in modern AI-assisted development workflows and rapid digital prototyping.',
      icon: Cpu
    },
    {
      title: 'Event Coordination Certificate',
      issuer: 'PTTA Federation',
      group: 'events',
      category: 'Event Coordination',
      description:
        'Recognized for operational planning, scheduling, and on-ground coordination for official federation events.',
      icon: Trophy
    },
    {
      title: 'Sports Mania 4.0 — Event Coordination',
      issuer: 'Organizing Committee',
      group: 'events',
      category: 'Event Coordination',
      description:
        'Coordinated participant schedules, venue logistics, and cross-team execution during Sports Mania 4.0.',
      icon: CalendarCheck
    },
    {
      title: 'Sports Mania 5.0 — Event Coordination',
      issuer: 'Organizing Committee',
      group: 'events',
      category: 'Event Coordination',
      description:
        'Led operational coordination and event-day task management for the fifth edition of Sports Mania.',
      icon: CalendarCheck
    },
    {
      title: 'Chatra Sansad 2025 — Event Coordination',
      issuer: 'Chatra Sansad 2025',
      group: 'events',
      category: 'Event Coordination',
      description:
        'Managed delegate coordination, session logistics, and protocol execution for Chatra Sansad 2025.',
      icon: Building2
    },
    {
      title: 'Reimagine — Event Coordination',
      issuer: 'Event Committee',
      group: 'events',
      category: 'Event Coordination',
      description:
        'Supported event planning, stage flow, and collaborative team execution for Reimagine.',
      icon: Sparkles
    },
    {
      title: 'Youth Vibe — Event Coordination',
      issuer: 'Youth Vibe',
      group: 'events',
      category: 'Event Coordination',
      description:
        'Coordinated multi-team logistics, participant engagement, and live event operations at Youth Vibe.',
      icon: Users
    },
    {
      title: 'Additional Event Management & Coordination Credentials',
      issuer: 'Multiple Institutional Events',
      group: 'events',
      category: 'Event Coordination',
      description:
        'Awarded multiple additional certificates for organizing, coordinating, and managing institutional and student events.',
      icon: Award
    }
  ];

  const filteredCertifications =
    certFilter === 'all'
      ? certifications
      : certifications.filter((cert) => cert.group === certFilter);

  const professionalInterests = [
    {
      title: 'Business Analysis & Decision Making',
      description:
        'Evaluating operational workflows, identifying bottlenecks, and supporting clear, structured business decisions.',
      icon: Compass
    },
    {
      title: 'Business Operations & Administration',
      description:
        'Streamlining day-to-day administrative processes to ensure dependable execution and organizational efficiency.',
      icon: Building2
    },
    {
      title: 'Event & Project Coordination',
      description:
        'Planning schedules, coordinating participants, and delivering structured events and professional initiatives on time.',
      icon: CalendarCheck
    },
    {
      title: 'Digital Marketing & Growth',
      description:
        'Applying modern digital marketing fundamentals to strengthen brand visibility and audience outreach.',
      icon: TrendingUp
    },
    {
      title: 'Human Resources & People Operations',
      description:
        'Fostering cohesive team environments, clear internal communication, and collaborative workplace dynamics.',
      icon: Users
    },
    {
      title: 'Entrepreneurship & Strategy',
      description:
        'Exploring scalable business ideas, resource planning, and sustainable growth strategies in dynamic markets.',
      icon: Layers
    }
  ];

  return (
    <div className="min-h-screen bg-white text-[#0F172A] font-sans antialiased selection:bg-[#0F2942] selection:text-white">
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Plus+Jakarta+Sans:wght@600;700;800&display=swap');

        html {
          scroll-behavior: smooth;
          font-family: 'Inter', -apple-system, BlinkMacSystemFont, sans-serif;
        }

        h1, h2, h3, .font-heading {
          font-family: 'Plus Jakarta Sans', -apple-system, BlinkMacSystemFont, sans-serif;
        }

        .corporate-grid-bg {
          background-image: linear-gradient(to right, rgba(15, 41, 66, 0.04) 1px, transparent 1px),
                            linear-gradient(to bottom, rgba(15, 41, 66, 0.04) 1px, transparent 1px);
          background-size: 40px 40px;
        }

        @media print {
          body * {
            visibility: hidden !important;
          }
          #printable-resume-area,
          #printable-resume-area * {
            visibility: visible !important;
          }
          #printable-resume-area {
            position: fixed !important;
            left: 0 !important;
            top: 0 !important;
            width: 100% !important;
            margin: 0 !important;
            padding: 24px !important;
            background: #ffffff !important;
            box-shadow: none !important;
            border: none !important;
          }
          .no-print {
            display: none !important;
          }
        }
      `}</style>

      <header
        className={`fixed top-0 inset-x-0 z-40 transition-all duration-300 ${
          scrolled
            ? 'bg-white/95 backdrop-blur-md border-b border-slate-200/80 shadow-sm py-3'
            : 'bg-white/80 backdrop-blur-sm border-b border-transparent py-4'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
          <button
            onClick={() => scrollToSection('home')}
            className="flex items-center gap-3 group focus:outline-none"
            aria-label="Ayush Kumar Chaudhary Home"
          >
            <div className="w-10 h-10 rounded-lg bg-[#0F2942] text-white flex items-center justify-center font-heading font-bold text-base tracking-wider shadow-sm group-hover:bg-[#2563EB] transition-colors">
              AC
            </div>
            <div className="text-left">
              <span className="block font-heading font-bold text-[#0F172A] text-base leading-tight">
                Ayush Chaudhary
              </span>
              <span className="block text-[11px] font-medium text-[#64748B] tracking-wide uppercase">
                Business Analyst
              </span>
            </div>
          </button>

          <nav className="hidden lg:flex items-center gap-1">
            {navItems.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => scrollToSection(item.id)}
                  className={`px-3.5 py-2 rounded-lg text-sm font-medium transition-all ${
                    isActive
                      ? 'text-[#0F2942] bg-slate-100 font-semibold'
                      : 'text-[#475569] hover:text-[#0F2942] hover:bg-slate-50'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </nav>

          <div className="hidden sm:flex items-center gap-3">
            <button
              onClick={() => setResumeModalOpen(true)}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-[#0F2942] text-white text-sm font-medium hover:bg-[#1a3c5e] transition-all shadow-sm hover:shadow cursor-pointer"
            >
              <Download className="w-4 h-4" />
              <span>Download Resume</span>
            </button>
          </div>

          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden p-2.5 rounded-lg text-[#0F172A] hover:bg-slate-100 transition-colors"
            aria-label="Toggle Navigation Menu"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {mobileMenuOpen && (
          <div className="lg:hidden bg-white border-b border-slate-200 px-4 pt-3 pb-6 shadow-lg">
            <div className="flex flex-col space-y-1">
              {navItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() => scrollToSection(item.id)}
                  className={`w-full text-left px-4 py-3 rounded-lg text-sm font-medium transition-colors ${
                    activeSection === item.id
                      ? 'bg-slate-100 text-[#0F2942] font-semibold'
                      : 'text-[#475569] hover:bg-slate-50 hover:text-[#0F2942]'
                  }`}
                >
                  {item.label}
                </button>
              ))}
              <div className="pt-3 mt-2 border-t border-slate-100">
                <button
                  onClick={() => {
                    setMobileMenuOpen(false);
                    setResumeModalOpen(true);
                  }}
                  className="w-full inline-flex items-center justify-center gap-2 px-4 py-3 rounded-lg bg-[#0F2942] text-white text-sm font-medium hover:bg-[#1a3c5e] transition-colors"
                >
                  <Download className="w-4 h-4" />
                  <span>Download Resume</span>
                </button>
              </div>
            </div>
          </div>
        )}
      </header>

      <section
        id="home"
        className="relative pt-28 pb-20 lg:pt-36 lg:pb-28 overflow-hidden corporate-grid-bg border-b border-slate-200/70"
      >
        <div className="absolute inset-0 bg-gradient-to-b from-slate-50/90 via-white/80 to-white pointer-events-none" />
        <div className="absolute top-20 right-0 w-96 h-96 bg-blue-50/70 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 left-10 w-80 h-80 bg-slate-100/80 rounded-full blur-3xl pointer-events-none" />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
            <div className="lg:col-span-7 space-y-6">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-slate-100 border border-slate-200/90 text-[#0F2942] text-xs font-semibold tracking-wide uppercase">
                <span className="w-2 h-2 rounded-full bg-[#2563EB]" />
                <span>Aspiring Business Analyst • Business Administration</span>
              </div>

              <h1 className="font-heading text-3xl sm:text-4xl lg:text-[46px] font-extrabold text-[#0F172A] leading-[1.15] tracking-tight">
                Hello, I&apos;m{' '}
                <span className="text-[#0F2942] block sm:inline">
                  Ayush Kumar Chaudhary.
                </span>
              </h1>

              <p className="text-lg sm:text-xl text-[#475569] font-normal leading-relaxed max-w-2xl">
                Driving operational excellence through structured decision-making, event coordination, and analytical business thinking.
              </p>

              <p className="text-sm font-medium text-[#64748B] border-l-2 border-[#2563EB] pl-4">
                Aspiring Business Analyst &nbsp;|&nbsp; Business Administration &nbsp;|&nbsp; Operations &amp; Event Coordination
              </p>

              <div className="pt-2 flex flex-wrap items-center gap-4">
                <button
                  onClick={() => scrollToSection('about')}
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-lg bg-[#0F2942] text-white text-sm font-semibold hover:bg-[#1a3c5e] transition-all shadow-sm hover:shadow-md cursor-pointer"
                >
                  <span>Explore Portfolio</span>
                  <ArrowUpRight className="w-4 h-4" />
                </button>

                <button
                  onClick={() => setResumeModalOpen(true)}
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-lg bg-white text-[#0F172A] border border-slate-300 text-sm font-semibold hover:bg-slate-50 hover:border-slate-400 transition-all cursor-pointer"
                >
                  <Download className="w-4 h-4 text-[#0F2942]" />
                  <span>Download Resume</span>
                </button>
              </div>

              <div className="pt-6 grid grid-cols-3 gap-4 sm:gap-6 max-w-lg border-t border-slate-200/80">
                <div>
                  <p className="font-heading text-xl sm:text-2xl font-bold text-[#0F2942]">
                    15+
                  </p>
                  <p className="text-xs text-[#64748B] mt-0.5">
                    Certifications &amp; Events
                  </p>
                </div>
                <div>
                  <p className="font-heading text-xl sm:text-2xl font-bold text-[#0F2942]">
                    DBA
                  </p>
                  <p className="text-xs text-[#64748B] mt-0.5">
                    Business Admin (Pursuing)
                  </p>
                </div>
                <div>
                  <p className="font-heading text-xl sm:text-2xl font-bold text-[#0F2942]">
                    Wissen
                  </p>
                  <p className="text-xs text-[#64748B] mt-0.5">
                    Student Organisation
                  </p>
                </div>
              </div>
            </div>

            <div className="lg:col-span-5 flex justify-center lg:justify-end">
              <div className="relative w-full max-w-sm">
                <div className="absolute -inset-3 rounded-2xl bg-gradient-to-tr from-[#0F2942]/10 via-[#2563EB]/10 to-slate-100 border border-slate-200/80 transform rotate-2" />
                <div className="absolute -top-4 -right-4 w-24 h-24 rounded-xl border border-[#2563EB]/20 bg-blue-50/40 -z-10" />

                <div className="relative bg-white rounded-2xl p-3 border-2 border-[#0F2942]/15 shadow-xl">
                  <div className="relative aspect-[4/5] w-full rounded-xl overflow-hidden bg-slate-100 border border-slate-200">
                    {!portraitError ? (
                      <img
                        src="./ayush-portrait.jpg"
                        alt="Ayush Kumar Chaudhary - Aspiring Business Analyst"
                        onError={() => setPortraitError(true)}
                        className="w-full h-full object-cover object-top"
                      />
                    ) : (
                      <div className="w-full h-full flex flex-col items-center justify-between bg-gradient-to-b from-slate-100 via-slate-50 to-slate-200/80 p-6 text-center">
                        <div className="w-full flex justify-between items-center text-[11px] font-medium text-slate-400">
                          <span>PORTRAIT</span>
                          <span>AC • 2026</span>
                        </div>

                        <div className="my-auto flex flex-col items-center">
                          <div className="w-28 h-28 rounded-full bg-[#0F2942] text-white flex items-center justify-center shadow-md border-4 border-white mb-4">
                            <span className="font-heading text-3xl font-bold tracking-wider">
                              AC
                            </span>
                          </div>
                          <p className="font-heading font-bold text-[#0F172A] text-lg">
                            Ayush Kumar Chaudhary
                          </p>
                          <p className="text-xs text-[#475569] mt-1">
                            Aspiring Business Analyst
                          </p>
                        </div>

                        <div className="w-full rounded-lg bg-white/90 border border-slate-200/90 px-3 py-2 text-[11px] text-[#64748B]">
                          Place <code className="font-mono text-[#0F2942]">ayush-portrait.jpg</code> in public folder to display photo
                        </div>
                      </div>
                    )}

                    <div className="absolute bottom-3 left-3 right-3 bg-white/95 backdrop-blur-md rounded-lg px-3.5 py-2.5 border border-slate-200/90 shadow-sm flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <MapPin className="w-4 h-4 text-[#2563EB] shrink-0" />
                        <span className="text-xs font-semibold text-[#0F172A]">
                          Based in Bihar, India
                        </span>
                      </div>
                      <span className="inline-flex items-center gap-1 text-[11px] font-medium text-emerald-700 bg-emerald-50 border border-emerald-200 px-2 py-0.5 rounded-full">
                        <span className="w-1.5 h-1.5 rounded-full bg-emerald-600" />
                        Open to Roles
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="about" className="py-20 lg:py-24 bg-[#F8FAFC] border-b border-slate-200/70">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionReveal>
            <div className="max-w-3xl">
              <span className="text-xs font-bold tracking-widest uppercase text-[#2563EB]">
                Executive Summary
              </span>
              <h2 className="font-heading text-2xl sm:text-3xl lg:text-4xl font-bold text-[#0F172A] mt-2">
                Structured Thinking &amp; Collaborative Execution
              </h2>
            </div>
          </SectionReveal>

          <div className="mt-12 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            <SectionReveal className="lg:col-span-7" delay={100}>
              <div className="bg-white rounded-2xl p-7 sm:p-9 border border-slate-200/90 shadow-sm space-y-5">
                <p className="text-base sm:text-lg text-[#0F172A] font-medium leading-relaxed">
                  I am Ayush Kumar Chaudhary, a motivated Business Administration student with a strong foundation in management principles, digital marketing, and human resources.
                </p>
                <p className="text-base text-[#475569] leading-relaxed">
                  Certified in communication, entrepreneurship, and conflict management, I bring strong analytical decision-making and hands-on event and task coordination experience.
                </p>
                <p className="text-base text-[#475569] leading-relaxed">
                  As an active member of the Wissen Student Organisation, I thrive in collaborative environments—organizing initiatives, aligning teams, and contributing to shared organizational goals.
                </p>

                <div className="pt-4 border-t border-slate-100 flex flex-wrap items-center gap-6 text-sm text-[#475569]">
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-[#2563EB]" />
                    <span>Analytical Problem Solver</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-[#2563EB]" />
                    <span>Reliable Team Coordinator</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-[#2563EB]" />
                    <span>Goal-Oriented Mindset</span>
                  </div>
                </div>
              </div>
            </SectionReveal>

            <div className="lg:col-span-5 space-y-4">
              <SectionReveal delay={150}>
                <div className="bg-white rounded-xl p-5 border border-slate-200/90 shadow-sm hover:border-[#0F2942]/30 transition-all">
                  <div className="flex items-start gap-4">
                    <div className="w-11 h-11 rounded-lg bg-slate-100 text-[#0F2942] flex items-center justify-center shrink-0">
                      <Target className="w-5 h-5" />
                    </div>
                    <div>
                      <h3 className="font-heading font-bold text-[#0F172A] text-base">
                        Decision Making
                      </h3>
                      <p className="text-sm text-[#475569] mt-1 leading-relaxed">
                        Evaluating options methodically and making sound, timely judgments in academic and organizational responsibilities.
                      </p>
                    </div>
                  </div>
                </div>
              </SectionReveal>

              <SectionReveal delay={220}>
                <div className="bg-white rounded-xl p-5 border border-slate-200/90 shadow-sm hover:border-[#0F2942]/30 transition-all">
                  <div className="flex items-start gap-4">
                    <div className="w-11 h-11 rounded-lg bg-blue-50 text-[#2563EB] flex items-center justify-center shrink-0">
                      <CalendarCheck className="w-5 h-5" />
                    </div>
                    <div>
                      <h3 className="font-heading font-bold text-[#0F172A] text-base">
                        Event &amp; Task Coordination
                      </h3>
                      <p className="text-sm text-[#475569] mt-1 leading-relaxed">
                        Coordinating schedules, workflows, and team deliverables to execute events and professional tasks smoothly.
                      </p>
                    </div>
                  </div>
                </div>
              </SectionReveal>

              <SectionReveal delay={290}>
                <div className="bg-white rounded-xl p-5 border border-slate-200/90 shadow-sm hover:border-[#0F2942]/30 transition-all">
                  <div className="flex items-start gap-4">
                    <div className="w-11 h-11 rounded-lg bg-slate-100 text-[#0F2942] flex items-center justify-center shrink-0">
                      <Users className="w-5 h-5" />
                    </div>
                    <div>
                      <h3 className="font-heading font-bold text-[#0F172A] text-base">
                        Wissen Student Organisation Member
                      </h3>
                      <p className="text-sm text-[#475569] mt-1 leading-relaxed">
                        Contributing leadership, clear communication, and collaborative teamwork toward shared student initiatives.
                      </p>
                    </div>
                  </div>
                </div>
              </SectionReveal>
            </div>
          </div>
        </div>
      </section>

      <section id="education" className="py-20 lg:py-24 bg-white border-b border-slate-200/70">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionReveal>
            <div className="max-w-3xl">
              <span className="text-xs font-bold tracking-widest uppercase text-[#2563EB]">
                Academic Foundation
              </span>
              <h2 className="font-heading text-2xl sm:text-3xl lg:text-4xl font-bold text-[#0F172A] mt-2">
                Education &amp; Qualifications
              </h2>
              <p className="text-base text-[#475569] mt-3">
                Building formal business management expertise alongside a disciplined academic record.
              </p>
            </div>
          </SectionReveal>

          <div className="mt-12 relative max-w-4xl">
            <div className="hidden sm:block absolute left-8 top-6 bottom-6 w-0.5 bg-slate-200" />

            <div className="space-y-8">
              <SectionReveal delay={100}>
                <div className="relative sm:pl-20">
                  <div className="hidden sm:flex absolute left-3 top-6 w-10 h-10 rounded-full bg-[#0F2942] text-white items-center justify-center ring-4 ring-white shadow-sm">
                    <GraduationCap className="w-5 h-5" />
                  </div>

                  <div className="bg-white rounded-2xl p-6 sm:p-8 border border-slate-200 shadow-sm hover:shadow-md transition-all">
                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <div className="flex items-center gap-3">
                        <div className="sm:hidden w-10 h-10 rounded-lg bg-[#0F2942] text-white flex items-center justify-center">
                          <GraduationCap className="w-5 h-5" />
                        </div>
                        <div>
                          <h3 className="font-heading text-xl font-bold text-[#0F172A]">
                            Diploma in Business Administration
                          </h3>
                          <p className="text-sm text-[#475569] mt-0.5">
                            Business Management, Operations &amp; Organizational Principles
                          </p>
                        </div>
                      </div>

                      <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full text-xs font-semibold bg-blue-50 text-[#2563EB] border border-blue-200/80">
                        <span className="w-1.5 h-1.5 rounded-full bg-[#2563EB] animate-pulse" />
                        Status: Pursuing
                      </span>
                    </div>

                    <p className="text-sm text-[#475569] mt-4 leading-relaxed">
                      Focused on management fundamentals, business operations, human resource coordination, digital marketing concepts, and analytical problem-solving for organizational growth.
                    </p>
                  </div>
                </div>
              </SectionReveal>

              <SectionReveal delay={200}>
                <div className="relative sm:pl-20">
                  <div className="hidden sm:flex absolute left-3 top-6 w-10 h-10 rounded-full bg-slate-100 text-[#0F2942] border border-slate-300 items-center justify-center ring-4 ring-white">
                    <Building2 className="w-5 h-5" />
                  </div>

                  <div className="bg-white rounded-2xl p-6 sm:p-8 border border-slate-200 shadow-sm hover:shadow-md transition-all">
                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <div className="flex items-center gap-3">
                        <div className="sm:hidden w-10 h-10 rounded-lg bg-slate-100 text-[#0F2942] flex items-center justify-center">
                          <Building2 className="w-5 h-5" />
                        </div>
                        <div>
                          <h3 className="font-heading text-xl font-bold text-[#0F172A]">
                            Class 10 (Secondary School)
                          </h3>
                          <p className="text-sm font-medium text-[#475569] mt-0.5">
                            DAV Public School
                          </p>
                        </div>
                      </div>

                      <span className="inline-flex items-center px-3.5 py-1 rounded-full text-xs font-semibold bg-slate-100 text-[#0F2942] border border-slate-200">
                        Score: 70%
                      </span>
                    </div>

                    <p className="text-sm text-[#475569] mt-4 leading-relaxed">
                      Completed secondary education with a strong grounding in analytical subjects, communication, and extracurricular participation.
                    </p>
                  </div>
                </div>
              </SectionReveal>
            </div>
          </div>
        </div>
      </section>

      <section id="skills" className="py-20 lg:py-24 bg-[#F8FAFC] border-b border-slate-200/70">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionReveal>
            <div className="max-w-3xl">
              <span className="text-xs font-bold tracking-widest uppercase text-[#2563EB]">
                Capabilities &amp; Strengths
              </span>
              <h2 className="font-heading text-2xl sm:text-3xl lg:text-4xl font-bold text-[#0F172A] mt-2">
                Professional &amp; Core Competencies
              </h2>
              <p className="text-base text-[#475569] mt-3">
                A balanced combination of analytical decision-making, operational coordination, and interpersonal communication.
              </p>
            </div>
          </SectionReveal>

          <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-7">
            {skillCategories.map((category, idx) => {
              const IconComponent = category.icon;
              return (
                <SectionReveal key={category.title} delay={idx * 100}>
                  <div className="h-full bg-white rounded-2xl p-7 border border-slate-200/90 shadow-sm hover:shadow-md hover:-translate-y-1 transition-all duration-300 flex flex-col">
                    <div className="w-12 h-12 rounded-xl bg-[#0F2942] text-white flex items-center justify-center mb-5 shadow-sm">
                      <IconComponent className="w-6 h-6" />
                    </div>

                    <h3 className="font-heading text-xl font-bold text-[#0F172A]">
                      {category.title}
                    </h3>
                    <p className="text-xs text-[#64748B] mt-1 mb-6">
                      {category.subtitle}
                    </p>

                    <ul className="space-y-3 mt-auto">
                      {category.skills.map((skill) => (
                        <li
                          key={skill}
                          className="flex items-center gap-3 p-2.5 rounded-lg bg-slate-50/80 border border-slate-100 text-sm font-medium text-[#0F172A] hover:border-slate-200 hover:bg-slate-100/70 transition-colors"
                        >
                          <CheckCircle2 className="w-4 h-4 text-[#2563EB] shrink-0" />
                          <span>{skill}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </SectionReveal>
              );
            })}
          </div>

          <SectionReveal delay={250} className="mt-12">
            <div className="bg-[#0F2942] rounded-2xl p-7 sm:p-9 text-white shadow-md relative overflow-hidden">
              <div className="absolute right-0 top-0 w-64 h-64 bg-white/5 rounded-full -translate-y-1/2 translate-x-1/3 pointer-events-none" />
              <div className="relative flex flex-col lg:flex-row lg:items-center justify-between gap-6">
                <div className="space-y-2 max-w-2xl">
                  <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 text-blue-200 text-xs font-semibold tracking-wide uppercase">
                    <UserCheck className="w-3.5 h-3.5" />
                    <span>Extracurricular &amp; Leadership Experience</span>
                  </div>
                  <h3 className="font-heading text-xl sm:text-2xl font-bold text-white">
                    Member — Wissen Student Organisation
                  </h3>
                  <p className="text-sm sm:text-base text-slate-200 leading-relaxed">
                    Actively involved in coordinating student events, supporting cross-functional team workflows, facilitating clear communication among peers, and executing professional student initiatives with accountability.
                  </p>
                </div>

                <div className="flex flex-wrap gap-2.5 lg:justify-end shrink-0">
                  <span className="px-3.5 py-2 rounded-lg bg-white/10 border border-white/15 text-xs font-medium text-white">
                    Event Coordination
                  </span>
                  <span className="px-3.5 py-2 rounded-lg bg-white/10 border border-white/15 text-xs font-medium text-white">
                    Cross-Functional Teamwork
                  </span>
                  <span className="px-3.5 py-2 rounded-lg bg-white/10 border border-white/15 text-xs font-medium text-white">
                    Student Leadership
                  </span>
                </div>
              </div>
            </div>
          </SectionReveal>
        </div>
      </section>

      <section id="certifications" className="py-20 lg:py-24 bg-white border-b border-slate-200/70">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionReveal>
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
              <div className="max-w-3xl">
                <span className="text-xs font-bold tracking-widest uppercase text-[#2563EB]">
                  Verified Credentials &amp; Event Leadership
                </span>
                <h2 className="font-heading text-2xl sm:text-3xl lg:text-4xl font-bold text-[#0F172A] mt-2">
                  Certifications &amp; Event Coordination
                </h2>
                <p className="text-base text-[#475569] mt-3">
                  Credentials across Coursera, atingi, Udemy, Cero.ai, and large-scale institutional event coordination.
                </p>
              </div>

              <div className="flex flex-wrap gap-2">
                {[
                  { key: 'all', label: `All (${certifications.length})` },
                  {
                    key: 'business',
                    label: `Business & HR (${certifications.filter((c) => c.group === 'business').length})`
                  },
                  {
                    key: 'digital',
                    label: `Digital & Tech (${certifications.filter((c) => c.group === 'digital').length})`
                  },
                  {
                    key: 'events',
                    label: `Event Coordination (${certifications.filter((c) => c.group === 'events').length})`
                  }
                ].map((tab) => (
                  <button
                    key={tab.key}
                    type="button"
                    onClick={() =>
                      setCertFilter(tab.key as 'all' | 'business' | 'digital' | 'events')
                    }
                    className={`px-3.5 py-2 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
                      certFilter === tab.key
                        ? 'bg-[#0F2942] text-white shadow-sm'
                        : 'bg-slate-100 text-[#475569] hover:bg-slate-200/80 hover:text-[#0F172A]'
                    }`}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>
            </div>
          </SectionReveal>

          <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredCertifications.map((cert, idx) => {
              const IconComponent = cert.icon;
              return (
                <SectionReveal key={cert.title} delay={(idx % 6) * 60}>
                  <div className="h-full bg-white rounded-2xl p-6 border border-slate-200 shadow-sm hover:shadow-md hover:border-[#2563EB]/40 transition-all group flex flex-col">
                    <div className="flex items-center justify-between gap-2 mb-4">
                      <div className="w-11 h-11 rounded-xl bg-slate-100 text-[#0F2942] group-hover:bg-[#0F2942] group-hover:text-white transition-colors flex items-center justify-center shrink-0">
                        <IconComponent className="w-5 h-5" />
                      </div>
                      <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#0F2942] bg-slate-100 px-2.5 py-1 rounded-md border border-slate-200/80">
                        <Award className="w-3.5 h-3.5 text-[#2563EB] shrink-0" />
                        <span>{cert.issuer}</span>
                      </span>
                    </div>

                    <span className="text-[11px] font-semibold uppercase tracking-wider text-[#2563EB]">
                      {cert.category}
                    </span>
                    <h3 className="font-heading text-lg font-bold text-[#0F172A] mt-1">
                      {cert.title}
                    </h3>
                    <p className="text-sm text-[#475569] mt-2 leading-relaxed">
                      {cert.description}
                    </p>
                  </div>
                </SectionReveal>
              );
            })}
          </div>
        </div>
      </section>

      <section id="interests" className="py-20 lg:py-24 bg-[#F8FAFC] border-b border-slate-200/70">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionReveal>
            <div className="max-w-3xl">
              <span className="text-xs font-bold tracking-widest uppercase text-[#2563EB]">
                Focus Areas
              </span>
              <h2 className="font-heading text-2xl sm:text-3xl lg:text-4xl font-bold text-[#0F172A] mt-2">
                Professional Interests
              </h2>
              <p className="text-base text-[#475569] mt-3">
                Domains where I aim to contribute analytical clarity, structured coordination, and continuous learning.
              </p>
            </div>
          </SectionReveal>

          <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {professionalInterests.map((interest, idx) => {
              const IconComponent = interest.icon;
              return (
                <SectionReveal key={interest.title} delay={idx * 75}>
                  <div className="h-full bg-white rounded-2xl p-6 border border-slate-200/90 shadow-sm hover:shadow-md hover:-translate-y-0.5 transition-all">
                    <div className="w-10 h-10 rounded-lg bg-blue-50 text-[#2563EB] flex items-center justify-center mb-4">
                      <IconComponent className="w-5 h-5" />
                    </div>
                    <h3 className="font-heading text-lg font-bold text-[#0F172A]">
                      {interest.title}
                    </h3>
                    <p className="text-sm text-[#475569] mt-2 leading-relaxed">
                      {interest.description}
                    </p>
                  </div>
                </SectionReveal>
              );
            })}
          </div>
        </div>
      </section>

      <section id="contact" className="py-20 lg:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionReveal>
            <div className="max-w-3xl">
              <span className="text-xs font-bold tracking-widest uppercase text-[#2563EB]">
                Get In Touch
              </span>
              <h2 className="font-heading text-2xl sm:text-3xl lg:text-4xl font-bold text-[#0F172A] mt-2">
                Let&apos;s Connect
              </h2>
              <p className="text-base text-[#475569] mt-3 leading-relaxed">
                I&apos;m always open to discussing entry-level Business Analyst opportunities, operational roles, and collaborative business initiatives.
              </p>
            </div>
          </SectionReveal>

          <div className="mt-12 grid grid-cols-1 lg:grid-cols-12 gap-10">
            <div className="lg:col-span-5 space-y-5">
              <SectionReveal delay={100}>
                <div className="bg-[#F8FAFC] rounded-2xl p-6 border border-slate-200/90 space-y-5">
                  <h3 className="font-heading text-lg font-bold text-[#0F172A]">
                    Direct Contact Information
                  </h3>

                  <div className="space-y-4">
                    <div className="bg-white rounded-xl p-4 border border-slate-200/80 flex items-center justify-between gap-3">
                      <div className="flex items-center gap-3.5 min-w-0">
                        <div className="w-10 h-10 rounded-lg bg-[#0F2942] text-white flex items-center justify-center shrink-0">
                          <Mail className="w-4 h-4" />
                        </div>
                        <div className="min-w-0">
                          <span className="block text-xs font-medium text-[#64748B]">
                            Email Address
                          </span>
                          <a
                            href="mailto:ayushchaudhary90457@gmail.com"
                            className="block text-sm font-semibold text-[#0F172A] hover:text-[#2563EB] truncate"
                          >
                            ayushchaudhary90457@gmail.com
                          </a>
                        </div>
                      </div>
                      <button
                        type="button"
                        onClick={() =>
                          handleCopy('ayushchaudhary90457@gmail.com', 'email')
                        }
                        className="p-2 rounded-lg text-[#64748B] hover:text-[#0F2942] hover:bg-slate-100 transition-colors shrink-0"
                        title="Copy Email"
                      >
                        {copiedField === 'email' ? (
                          <Check className="w-4 h-4 text-emerald-600" />
                        ) : (
                          <Copy className="w-4 h-4" />
                        )}
                      </button>
                    </div>

                    <div className="bg-white rounded-xl p-4 border border-slate-200/80 flex items-center justify-between gap-3">
                      <div className="flex items-center gap-3.5">
                        <div className="w-10 h-10 rounded-lg bg-[#0F2942] text-white flex items-center justify-center shrink-0">
                          <Phone className="w-4 h-4" />
                        </div>
                        <div>
                          <span className="block text-xs font-medium text-[#64748B]">
                            Phone Number
                          </span>
                          <a
                            href="tel:+916202775297"
                            className="block text-sm font-semibold text-[#0F172A] hover:text-[#2563EB]"
                          >
                            +91 6202775297
                          </a>
                        </div>
                      </div>
                      <button
                        type="button"
                        onClick={() => handleCopy('+91 6202775297', 'phone')}
                        className="p-2 rounded-lg text-[#64748B] hover:text-[#0F2942] hover:bg-slate-100 transition-colors shrink-0"
                        title="Copy Phone Number"
                      >
                        {copiedField === 'phone' ? (
                          <Check className="w-4 h-4 text-emerald-600" />
                        ) : (
                          <Copy className="w-4 h-4" />
                        )}
                      </button>
                    </div>

                    <div className="bg-white rounded-xl p-4 border border-slate-200/80 flex items-center gap-3.5">
                      <div className="w-10 h-10 rounded-lg bg-[#0F2942] text-white flex items-center justify-center shrink-0">
                        <MapPin className="w-4 h-4" />
                      </div>
                      <div>
                        <span className="block text-xs font-medium text-[#64748B]">
                          Location
                        </span>
                        <span className="block text-sm font-semibold text-[#0F172A]">
                          Bihar, India
                        </span>
                      </div>
                    </div>
                  </div>

                  <div className="pt-2">
                    <button
                      type="button"
                      onClick={() => setResumeModalOpen(true)}
                      className="w-full inline-flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-white border border-slate-300 text-sm font-semibold text-[#0F2942] hover:bg-slate-100 transition-colors cursor-pointer"
                    >
                      <FileText className="w-4 h-4" />
                      <span>Preview &amp; Print Official CV</span>
                    </button>
                  </div>
                </div>
              </SectionReveal>
            </div>

            <div className="lg:col-span-7">
              <SectionReveal delay={180}>
                <form
                  onSubmit={handleFormSubmit}
                  noValidate
                  className="bg-white rounded-2xl p-6 sm:p-8 border border-slate-200 shadow-sm space-y-5"
                >
                  <h3 className="font-heading text-lg font-bold text-[#0F172A]">
                    Send a Direct Message
                  </h3>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label
                        htmlFor="contact-name"
                        className="block text-xs font-semibold uppercase tracking-wide text-[#475569] mb-2"
                      >
                        Your Name
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        value={formData.name}
                        onChange={(e) => {
                          setFormData({ ...formData, name: e.target.value });
                          if (formErrors.name) {
                            setFormErrors({ ...formErrors, name: undefined });
                          }
                        }}
                        placeholder="e.g., Rohan Verma"
                        className={`w-full px-4 py-3 rounded-lg border text-sm text-[#0F172A] placeholder:text-slate-400 focus:outline-none focus:ring-2 transition-all ${
                          formErrors.name
                            ? 'border-red-400 focus:ring-red-200'
                            : 'border-slate-300 focus:border-[#0F2942] focus:ring-[#0F2942]/15'
                        }`}
                      />
                      {formErrors.name && (
                        <p className="mt-1.5 text-xs text-red-600 flex items-center gap-1">
                          <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                          <span>{formErrors.name}</span>
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="contact-email"
                        className="block text-xs font-semibold uppercase tracking-wide text-[#475569] mb-2"
                      >
                        Email Address
                      </label>
                      <input
                        id="contact-email"
                        type="email"
                        value={formData.email}
                        onChange={(e) => {
                          setFormData({ ...formData, email: e.target.value });
                          if (formErrors.email) {
                            setFormErrors({ ...formErrors, email: undefined });
                          }
                        }}
                        placeholder="e.g., rohan@company.com"
                        className={`w-full px-4 py-3 rounded-lg border text-sm text-[#0F172A] placeholder:text-slate-400 focus:outline-none focus:ring-2 transition-all ${
                          formErrors.email
                            ? 'border-red-400 focus:ring-red-200'
                            : 'border-slate-300 focus:border-[#0F2942] focus:ring-[#0F2942]/15'
                        }`}
                      />
                      {formErrors.email && (
                        <p className="mt-1.5 text-xs text-red-600 flex items-center gap-1">
                          <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                          <span>{formErrors.email}</span>
                        </p>
                      )}
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-subject"
                      className="block text-xs font-semibold uppercase tracking-wide text-[#475569] mb-2"
                    >
                      Subject
                    </label>
                    <input
                      id="contact-subject"
                      type="text"
                      value={formData.subject}
                      onChange={(e) => {
                        setFormData({ ...formData, subject: e.target.value });
                        if (formErrors.subject) {
                          setFormErrors({ ...formErrors, subject: undefined });
                        }
                      }}
                      placeholder="e.g., Entry-Level Business Analyst Opportunity"
                      className={`w-full px-4 py-3 rounded-lg border text-sm text-[#0F172A] placeholder:text-slate-400 focus:outline-none focus:ring-2 transition-all ${
                        formErrors.subject
                          ? 'border-red-400 focus:ring-red-200'
                          : 'border-slate-300 focus:border-[#0F2942] focus:ring-[#0F2942]/15'
                      }`}
                    />
                    {formErrors.subject && (
                      <p className="mt-1.5 text-xs text-red-600 flex items-center gap-1">
                        <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                        <span>{formErrors.subject}</span>
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="contact-message"
                      className="block text-xs font-semibold uppercase tracking-wide text-[#475569] mb-2"
                    >
                      Message
                    </label>
                    <textarea
                      id="contact-message"
                      rows={4}
                      value={formData.message}
                      onChange={(e) => {
                        setFormData({ ...formData, message: e.target.value });
                        if (formErrors.message) {
                          setFormErrors({ ...formErrors, message: undefined });
                        }
                      }}
                      placeholder="Share details regarding the role, project, or collaboration..."
                      className={`w-full px-4 py-3 rounded-lg border text-sm text-[#0F172A] placeholder:text-slate-400 focus:outline-none focus:ring-2 transition-all resize-y ${
                        formErrors.message
                          ? 'border-red-400 focus:ring-red-200'
                          : 'border-slate-300 focus:border-[#0F2942] focus:ring-[#0F2942]/15'
                      }`}
                    />
                    {formErrors.message && (
                      <p className="mt-1.5 text-xs text-red-600 flex items-center gap-1">
                        <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                        <span>{formErrors.message}</span>
                      </p>
                    )}
                  </div>

                  {formNotice && (
                    <div className="p-3.5 rounded-lg bg-blue-50 border border-blue-200 text-xs font-medium text-[#0F2942] flex items-start gap-2.5">
                      <Sparkles className="w-4 h-4 text-[#2563EB] shrink-0 mt-0.5" />
                      <span>{formNotice}</span>
                    </div>
                  )}

                  <button
                    type="submit"
                    className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-lg bg-[#0F2942] text-white text-sm font-semibold hover:bg-[#1a3c5e] transition-all shadow-sm hover:shadow cursor-pointer"
                  >
                    <Send className="w-4 h-4" />
                    <span>Send Message</span>
                  </button>
                </form>
              </SectionReveal>
            </div>
          </div>
        </div>
      </section>

      <footer className="bg-[#0F2942] text-slate-300 py-12 border-t border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-lg bg-white text-[#0F2942] flex items-center justify-center font-heading font-bold text-sm">
              AC
            </div>
            <div>
              <p className="font-heading font-bold text-white text-sm">
                Ayush Kumar Chaudhary
              </p>
              <p className="text-xs text-slate-400">
                Aspiring Business Analyst • Bihar, India
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-6 text-xs text-slate-400">
            <a
              href="mailto:ayushchaudhary90457@gmail.com"
              className="hover:text-white transition-colors"
            >
              ayushchaudhary90457@gmail.com
            </a>
            <span>•</span>
            <a
              href="tel:+916202775297"
              className="hover:text-white transition-colors"
            >
              +91 6202775297
            </a>
          </div>

          <p className="text-xs text-slate-400">
            © {new Date().getFullYear()} Ayush Kumar Chaudhary. All rights reserved.
          </p>
        </div>
      </footer>

      {showBackToTop && (
        <button
          onClick={() => scrollToSection('home')}
          aria-label="Back to top"
          className="fixed bottom-6 right-6 z-30 w-11 h-11 rounded-full bg-[#0F2942] text-white shadow-lg hover:bg-[#2563EB] transition-all flex items-center justify-center cursor-pointer"
        >
          <ChevronUp className="w-5 h-5" />
        </button>
      )}

      {resumeModalOpen && (
        <div
          className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto"
          role="dialog"
          aria-modal="true"
          aria-labelledby="resume-modal-title"
        >
          <div className="bg-white rounded-2xl max-w-3xl w-full shadow-2xl border border-slate-200 overflow-hidden my-8">
            <div className="no-print flex items-center justify-between px-6 py-4 bg-slate-50 border-b border-slate-200">
              <div className="flex items-center gap-2.5">
                <FileText className="w-5 h-5 text-[#0F2942]" />
                <h3
                  id="resume-modal-title"
                  className="font-heading font-bold text-[#0F172A] text-base"
                >
                  Official Curriculum Vitae — Preview
                </h3>
              </div>

              <div className="flex items-center gap-2">
                <button
                  onClick={handlePrintResume}
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-[#0F2942] text-white text-xs sm:text-sm font-semibold hover:bg-[#1a3c5e] transition-colors cursor-pointer"
                >
                  <Printer className="w-4 h-4" />
                  <span>Print / Save as PDF</span>
                </button>
                <button
                  onClick={() => setResumeModalOpen(false)}
                  className="p-2 rounded-lg text-slate-500 hover:text-slate-800 hover:bg-slate-200/70 transition-colors cursor-pointer"
                  aria-label="Close Resume Preview"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>

            <div className="p-6 sm:p-10 max-h-[80vh] overflow-y-auto bg-white">
              <div
                id="printable-resume-area"
                className="max-w-2xl mx-auto bg-white text-[#0F172A] space-y-6"
              >
                <div className="text-center border-b-2 border-[#0F2942] pb-5">
                  <h1 className="font-heading text-2xl sm:text-3xl font-extrabold text-[#0F2942] tracking-tight">
                    Ayush Kumar Chaudhary
                  </h1>
                  <p className="text-xs sm:text-sm font-semibold text-[#475569] mt-1">
                    Business Administration &nbsp;|&nbsp; Management &nbsp;|&nbsp; Digital Marketing
                  </p>
                  <p className="text-xs text-[#475569] mt-2">
                    Phone: 6202775297 &nbsp;|&nbsp; Email: ayushchaudhary90457@gmail.com &nbsp;|&nbsp; Location: Bihar, India
                  </p>
                </div>

                <div>
                  <h2 className="font-heading text-xs font-bold uppercase tracking-wider text-[#0F2942] border-b border-slate-300 pb-1.5 mb-2.5">
                    Professional Summary
                  </h2>
                  <p className="text-xs sm:text-sm text-[#334155] leading-relaxed">
                    Motivated Business Administration student with a foundation in management principles, digital marketing, and human resources. Certified in communication, entrepreneurship and conflict management. Active member of the Wissen Student Organisation, with strong communication, leadership and teamwork skills and a collaborative approach to achieving shared goals.
                  </p>
                </div>

                <div>
                  <h2 className="font-heading text-xs font-bold uppercase tracking-wider text-[#0F2942] border-b border-slate-300 pb-1.5 mb-3">
                    Education
                  </h2>
                  <div className="space-y-3">
                    <div className="flex items-start justify-between">
                      <div>
                        <p className="text-xs sm:text-sm font-bold text-[#0F172A]">
                          Diploma in Business Administration
                        </p>
                      </div>
                      <span className="text-xs font-medium text-[#475569]">
                        Pursuing
                      </span>
                    </div>

                    <div className="flex items-start justify-between">
                      <div>
                        <p className="text-xs sm:text-sm font-bold text-[#0F172A]">
                          Class 10 (Secondary School)
                        </p>
                        <p className="text-xs text-[#475569]">DAV Public School</p>
                      </div>
                      <span className="text-xs font-medium text-[#475569]">
                        Score: 70%
                      </span>
                    </div>
                  </div>
                </div>

                <div>
                  <h2 className="font-heading text-xs font-bold uppercase tracking-wider text-[#0F2942] border-b border-slate-300 pb-1.5 mb-3">
                    Core Competencies
                  </h2>
                  <div className="grid grid-cols-3 border border-slate-200 rounded-t-md overflow-hidden text-xs font-medium text-[#0F172A] bg-slate-50">
                    <div className="p-2.5 border-r border-slate-200">
                      Professional Communication
                    </div>
                    <div className="p-2.5 border-r border-slate-200">
                      Time Management
                    </div>
                    <div className="p-2.5">Strategic Persuasion &amp; Influence</div>
                  </div>
                  <div className="grid grid-cols-3 border-x border-b border-slate-200 rounded-b-md overflow-hidden text-xs font-medium text-[#0F172A] bg-white">
                    <div className="p-2.5 border-r border-slate-200">
                      Decision Making
                    </div>
                    <div className="p-2.5 border-r border-slate-200">
                      Event Coordination
                    </div>
                    <div className="p-2.5">Leadership &amp; Teamwork</div>
                  </div>
                </div>

                <div>
                  <h2 className="font-heading text-xs font-bold uppercase tracking-wider text-[#0F2942] border-b border-slate-300 pb-1.5 mb-2.5">
                    Certifications &amp; Training
                  </h2>
                  <ul className="grid grid-cols-1 sm:grid-cols-2 gap-1.5 text-xs text-[#334155] list-disc list-inside">
                    <li>Human Resource Management (Coursera)</li>
                    <li>Diploma Course in HRM (Udemy)</li>
                    <li>Introduction to Entrepreneurship (Udemy)</li>
                    <li>Time Management (Udemy)</li>
                    <li>Digital Marketing (atingi)</li>
                    <li>Conflict Management &amp; Resolution (atingi)</li>
                    <li>Digital Safety &amp; Security (atingi)</li>
                    <li>Interpersonal Communication (atingi)</li>
                    <li>Vibe Coding with Cero.ai (Participation)</li>
                  </ul>
                </div>

                <div>
                  <h2 className="font-heading text-xs font-bold uppercase tracking-wider text-[#0F2942] border-b border-slate-300 pb-1.5 mb-2.5">
                    Event Coordination &amp; Extracurricular Activities
                  </h2>
                  <ul className="grid grid-cols-1 sm:grid-cols-2 gap-1.5 text-xs text-[#334155] list-disc list-inside">
                    <li>Active Member, Wissen Student Organisation</li>
                    <li>Event Coordination — PTTA Federation</li>
                    <li>Event Coordination — Sports Mania 4.0 &amp; 5.0</li>
                    <li>Event Coordination — Chatra Sansad 2025</li>
                    <li>Event Coordination — Reimagine &amp; Youth Vibe</li>
                    <li>Multiple Institutional Event Management Certificates</li>
                  </ul>
                </div>

                <div>
                  <h2 className="font-heading text-xs font-bold uppercase tracking-wider text-[#0F2942] border-b border-slate-300 pb-1.5 mb-2.5">
                    Extracurricular Activities
                  </h2>
                  <ul className="text-xs sm:text-sm text-[#334155] list-disc list-inside">
                    <li>Member, Wissen Student Organisation</li>
                  </ul>
                </div>

                <div>
                  <h2 className="font-heading text-xs font-bold uppercase tracking-wider text-[#0F2942] border-b border-slate-300 pb-1.5 mb-2.5">
                    Career Objective
                  </h2>
                  <p className="text-xs sm:text-sm text-[#334155] leading-relaxed">
                    To secure an entry-level position in a growth-oriented organization where I can apply my Business Administration education and certified skills in digital marketing, human resources and entrepreneurship, while continuing to learn and contribute to business success.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default App;