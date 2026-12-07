import React, { useEffect, useState } from 'react';
import {
  ArrowRight,
  Award,
  BookOpen,
  Calendar,
  CheckCircle2,
  ChevronUp,
  Copy,
  Download,
  ExternalLink,
  GraduationCap,
  Mail,
  MapPin,
  Menu,
  Phone,
  Printer,
  Send,
  ShieldCheck,
  Sparkles,
  Target,
  TrendingUp,
  Users,
  X,
} from 'lucide-react';

interface CertificationItem {
  title: string;
  issuer: string;
  category: string;
  note: string;
}

interface SkillCategory {
  title: string;
  subtitle: string;
  items: string[];
}

interface TechnicalSkillItem {
  name: string;
  context: string;
  status: string;
}

interface InterestItem {
  title: string;
  description: string;
  icon: React.ComponentType<{ className?: string }>;
}

const NAV_LINKS = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'education', label: 'Education' },
  { id: 'skills', label: 'Skills' },
  { id: 'certifications', label: 'Certifications' },
  { id: 'interests', label: 'Interests' },
  { id: 'contact', label: 'Contact' },
];

const CERTIFICATIONS: CertificationItem[] = [
  {
    title: 'HRM Certificate',
    issuer: 'Coursera',
    category: 'Human Resource Management',
    note: 'Foundational human resource management concepts and workforce practices.',
  },
  {
    title: 'Digital Marketing',
    issuer: 'atingi',
    category: 'Digital Marketing',
    note: 'Core digital marketing principles and online audience engagement.',
  },
  {
    title: 'Conflict Management and Resolution',
    issuer: 'atingi',
    category: 'Workplace & Leadership',
    note: 'Structured approaches to resolving disagreements and maintaining team alignment.',
  },
  {
    title: 'Digital Safety and Security',
    issuer: 'atingi',
    category: 'Digital Operations',
    note: 'Safe digital practices, data awareness, and online security fundamentals.',
  },
  {
    title: 'Interpersonal Communication',
    issuer: 'atingi',
    category: 'Communication',
    note: 'Clear, empathetic, and structured interpersonal communication in professional settings.',
  },
  {
    title: 'Diploma Course in HRM',
    issuer: 'Udemy',
    category: 'Human Resource Management',
    note: 'Structured diploma-level coursework covering human resource administration.',
  },
  {
    title: 'Introduction of Entrepreneurship',
    issuer: 'Udemy',
    category: 'Business & Strategy',
    note: 'Fundamentals of business creation, value proposition, and venture planning.',
  },
  {
    title: 'Time Management',
    issuer: 'Udemy',
    category: 'Productivity & Execution',
    note: 'Prioritization, scheduling, and consistent task execution under deadlines.',
  },
  {
    title: 'Vibe Coding Participant',
    issuer: 'Cero.ai',
    category: 'AI & Modern Workflows',
    note: 'Hands-on participation in AI-assisted building and rapid prototyping.',
  },
  {
    title: 'Event Coordination Certificate',
    issuer: 'PTTA Federation',
    category: 'Event Coordination',
    note: 'Recognized for coordinating and managing federation event operations.',
  },
  {
    title: 'Sports Mania 4.0 — Event Coordination',
    issuer: 'Wissen Student Organisation',
    category: 'Event Coordination',
    note: 'Coordinated schedules, participant flow, and ground execution for Sports Mania 4.0.',
  },
  {
    title: 'Sports Mania 5.0 — Event Coordination',
    issuer: 'Wissen Student Organisation',
    category: 'Event Coordination',
    note: 'Assisted in organizing and coordinating multi-sport activities for Sports Mania 5.0.',
  },
  {
    title: 'Chatra Sansad 2025',
    issuer: 'Event Participation & Coordination',
    category: 'Leadership & Forums',
    note: 'Participated in and supported structured forum proceedings for Chatra Sansad 2025.',
  },
  {
    title: 'Reimagine — Event Coordination',
    issuer: 'Event Organizing Team',
    category: 'Event Coordination',
    note: 'Contributed to planning, logistics, and smooth coordination for Reimagine.',
  },
  {
    title: 'Youth Vibe — Event Coordination',
    issuer: 'Event Organizing Team',
    category: 'Event Coordination',
    note: 'Supported coordination, operations, and team alignment during Youth Vibe.',
  },
  {
    title: 'Event Management Certificates',
    issuer: 'Campus & Student Initiatives',
    category: 'Event Coordination',
    note: 'Additional certificates earned across event planning, coordination, and execution.',
  },
];

const SKILL_CATEGORIES: SkillCategory[] = [
  {
    title: 'Business Analysis & Decision Making',
    subtitle: 'Structured problem framing, sound judgment, and goal-driven execution',
    items: [
      'Decision Making',
      'Business Analysis Fundamentals',
      'Requirement & Situation Assessment',
      'Prioritization & Trade-off Evaluation',
      'Process Coordination',
      'Stakeholder Alignment',
    ],
  },
  {
    title: 'Event & Task Coordination',
    subtitle: 'Reliable ground execution, logistics tracking, and team follow-through',
    items: [
      'Event Coordination',
      'Professional Task Execution',
      'Time Management',
      'Team Collaboration',
      'Schedule & Workflow Tracking',
      'On-Ground Problem Resolution',
    ],
  },
  {
    title: 'Communication & Influence',
    subtitle: 'Clear alignment across peers, leads, participants, and stakeholders',
    items: [
      'Professional Communication',
      'Interpersonal Communication',
      'Manipulation & Persuasion Awareness',
      'Conflict Management & Resolution',
      'Active Listening',
      'Presentation & Briefing Clarity',
    ],
  },
  {
    title: 'Business Administration & Growth',
    subtitle: 'Core management principles, HR fundamentals, and market outreach',
    items: [
      'Business Administration',
      'Human Resource Management (HRM)',
      'Digital Marketing Fundamentals',
      'Entrepreneurship Basics',
      'Documentation & Record Keeping',
      'Accountability & Ownership',
    ],
  },
];

const TECHNICAL_SKILLS: TechnicalSkillItem[] = [
  {
    name: 'Spreadsheet & Data Organization',
    context: 'Tracking schedules, lists, and structured operational notes',
    status: 'Core Tool',
  },
  {
    name: 'Office & Documentation Tools',
    context: 'Preparing reports, summaries, and clean business documents',
    status: 'Core Tool',
  },
  {
    name: 'Digital Marketing & Outreach',
    context: 'Supporting campaign awareness and audience communication',
    status: 'Certified',
  },
  {
    name: 'AI-Assisted Workflows (Vibe Coding)',
    context: 'Exploring AI tools and rapid workflow building with Cero.ai',
    status: 'Explored',
  },
  {
    name: 'Digital Safety & Security Practices',
    context: 'Safe online handling and account/information hygiene',
    status: 'Certified',
  },
  {
    name: 'Analytics & CRM Platforms',
    context: 'Building practical business analysis and data reporting skills',
    status: 'Learning Track',
  },
];

const ACHIEVEMENTS_AND_LEARNING = [
  {
    title: 'Consistent Event & Campus Leadership',
    detail:
      'Earned event coordination recognition across Sports Mania 4.0, Sports Mania 5.0, PTTA Federation, Chatra Sansad 2025, Reimagine, and Youth Vibe alongside active involvement in Wissen Student Organisation.',
  },
  {
    title: 'Decisive & Dependable Task Ownership',
    detail:
      'Known among peers and organizers for stepping up on time-sensitive tasks, making practical decisions under pressure, and keeping coordinated activities moving smoothly.',
  },
  {
    title: 'Cross-Disciplinary Skill Building',
    detail:
      'Completed structured learning in HRM, digital marketing, entrepreneurship, conflict resolution, interpersonal communication, time management, and AI-assisted building.',
  },
  {
    title: 'Clear & Adaptable Communication',
    detail:
      'Communicates clearly in professional and team settings, navigates differing viewpoints constructively, and adapts quickly as requirements evolve.',
  },
];

const INTERESTS: InterestItem[] = [
  {
    title: 'Business Analysis',
    description: 'Breaking down business problems, clarifying workflows, and translating needs into practical action plans.',
    icon: TrendingUp,
  },
  {
    title: 'Event & Operations Management',
    description: 'Coordinating multi-person schedules, timelines, and live event logistics from planning to wrap-up.',
    icon: Calendar,
  },
  {
    title: 'Strategic Decision Making',
    description: 'Evaluating options clearly, weighing trade-offs, and committing to timely, structured choices.',
    icon: Target,
  },
  {
    title: 'Human Resources & People Ops',
    description: 'Supporting team dynamics, conflict resolution, and healthy workplace collaboration.',
    icon: Users,
  },
  {
    title: 'Digital Marketing & Growth',
    description: 'Understanding how clear messaging and digital channels attract and engage target audiences.',
    icon: Sparkles,
  },
  {
    title: 'Business Administration',
    description: 'Building organized habits around records, processes, and day-to-day operational reliability.',
    icon: ShieldCheck,
  },
];

export function App() {
  const [activeSection, setActiveSection] = useState<string>('home');
  const [mobileMenuOpen, setMobileMenuOpen] = useState<boolean>(false);
  const [showBackToTop, setShowBackToTop] = useState<boolean>(false);
  const [cvModalOpen, setCvModalOpen] = useState<boolean>(false);
  const [portraitError, setPortraitError] = useState<boolean>(false);
  const [copiedField, setCopiedField] = useState<'email' | 'phone' | null>(null);
  const [certFilter, setCertFilter] = useState<string>('All');

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });
  const [formErrors, setFormErrors] = useState<{
    name?: string;
    email?: string;
    subject?: string;
    message?: string;
  }>({});
  const [formNotice, setFormNotice] = useState<string>('');

  const certCategories = [
    'All',
    'Human Resource Management',
    'Event Coordination',
    'Digital Marketing',
    'Communication',
    'Business & Strategy',
  ];

  const filteredCertifications =
    certFilter === 'All'
      ? CERTIFICATIONS
      : CERTIFICATIONS.filter((item) => item.category === certFilter);

  useEffect(() => {
    const handleScroll = () => {
      setShowBackToTop(window.scrollY > 420);

      const scrollPosition = window.scrollY + 140;
      for (const link of NAV_LINKS) {
        const element = document.getElementById(link.id);
        if (element) {
          const top = element.offsetTop;
          const height = element.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(link.id);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const elements = document.querySelectorAll<HTMLElement>('[data-reveal]');
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('opacity-100', 'translate-y-0');
            entry.target.classList.remove('opacity-0', 'translate-y-6');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [certFilter]);

  const scrollToSection = (id: string) => {
    setMobileMenuOpen(false);
    const target = document.getElementById(id);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleCopy = async (text: string, field: 'email' | 'phone') => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedField(field);
      setTimeout(() => setCopiedField(null), 2000);
    } catch {
      setCopiedField(null);
    }
  };

  const validateForm = () => {
    const errors: {
      name?: string;
      email?: string;
      subject?: string;
      message?: string;
    } = {};

    if (!formData.name.trim()) {
      errors.name = 'Please enter your name.';
    }
    if (!formData.email.trim()) {
      errors.email = 'Please enter your email address.';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email.trim())) {
      errors.email = 'Please enter a valid email address.';
    }
    if (!formData.subject.trim()) {
      errors.subject = 'Please enter a subject.';
    }
    if (!formData.message.trim()) {
      errors.message = 'Please write a message.';
    }

    setFormErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFormNotice('');
    if (!validateForm()) return;

    const mailtoSubject = encodeURIComponent(formData.subject.trim());
    const mailtoBody = encodeURIComponent(
      `Name: ${formData.name.trim()}\nEmail: ${formData.email.trim()}\n\n${formData.message.trim()}`
    );

    setFormNotice(
      'Opening your default email client with your pre-filled message to ayushchaudhary90457@gmail.com.'
    );
    window.location.href = `mailto:ayushchaudhary90457@gmail.com?subject=${mailtoSubject}&body=${mailtoBody}`;
  };

  return (
    <div className="min-h-screen bg-[#F8FAFC] text-[#1E293B] antialiased selection:bg-[#DBEAFE] selection:text-[#0F2942]">
      <header className="sticky top-0 z-40 border-b border-slate-200/90 bg-white/95 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6 lg:px-8">
          <button
            type="button"
            onClick={() => scrollToSection('home')}
            className="flex items-center gap-3 text-left focus:outline-none"
          >
            <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#0F2942] text-sm font-bold tracking-wider text-white shadow-sm">
              AC
            </span>
            <div>
              <span className="block text-sm font-bold tracking-tight text-[#0F2942]">
                Ayush Kumar Chaudhary
              </span>
              <span className="block text-xs font-medium text-slate-500">
                Aspiring Business Analyst
              </span>
            </div>
          </button>

          <nav className="hidden items-center gap-1 md:flex" aria-label="Primary Navigation">
            {NAV_LINKS.map((link) => {
              const isActive = activeSection === link.id;
              return (
                <button
                  key={link.id}
                  type="button"
                  onClick={() => scrollToSection(link.id)}
                  className={`rounded-md px-3 py-2 text-sm font-medium transition-colors ${
                    isActive
                      ? 'bg-slate-100 font-semibold text-[#0F2942]'
                      : 'text-slate-600 hover:bg-slate-50 hover:text-[#0F2942]'
                  }`}
                >
                  {link.label}
                </button>
              );
            })}
          </nav>

          <div className="hidden items-center gap-2.5 md:flex">
            <button
              type="button"
              onClick={() => setCvModalOpen(true)}
              className="inline-flex items-center gap-2 rounded-lg bg-[#0F2942] px-4 py-2 text-sm font-semibold text-white shadow-sm transition hover:bg-[#183B5E]"
            >
              <Download className="h-4 w-4" />
              Resume / CV
            </button>
          </div>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="inline-flex items-center justify-center rounded-lg border border-slate-200 p-2 text-slate-700 hover:bg-slate-50 md:hidden"
            aria-label="Toggle Menu"
          >
            {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>

        {mobileMenuOpen && (
          <div className="border-t border-slate-200 bg-white px-4 py-4 md:hidden">
            <div className="flex flex-col space-y-1">
              {NAV_LINKS.map((link) => (
                <button
                  key={link.id}
                  type="button"
                  onClick={() => scrollToSection(link.id)}
                  className={`rounded-lg px-3 py-2.5 text-left text-sm font-medium ${
                    activeSection === link.id
                      ? 'bg-slate-100 font-semibold text-[#0F2942]'
                      : 'text-slate-600 hover:bg-slate-50 hover:text-[#0F2942]'
                  }`}
                >
                  {link.label}
                </button>
              ))}
              <button
                type="button"
                onClick={() => {
                  setMobileMenuOpen(false);
                  setCvModalOpen(true);
                }}
                className="mt-2 inline-flex items-center justify-center gap-2 rounded-lg bg-[#0F2942] px-4 py-2.5 text-sm font-semibold text-white"
              >
                <Download className="h-4 w-4" />
                View / Download Resume
              </button>
            </div>
          </div>
        )}
      </header>

      <main>
        <section
          id="home"
          className="relative overflow-hidden border-b border-slate-200/80 bg-gradient-to-b from-white via-[#F8FAFC] to-[#EFF6FF]/60 py-14 sm:py-20 lg:py-24"
        >
          <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
            <div className="space-y-6 lg:col-span-7">
              <div className="inline-flex flex-wrap items-center gap-2 rounded-full border border-blue-200/80 bg-blue-50 px-3.5 py-1.5 text-xs font-semibold tracking-wide text-[#0F2942]">
                <MapPin className="h-3.5 w-3.5 text-[#2563EB]" />
                Bihar, India • Diploma in Business Administration (Pursuing)
              </div>

              <div className="space-y-3">
                <p className="text-sm font-semibold uppercase tracking-widest text-[#2563EB]">
                  Aspiring Business Analyst
                </p>
                <h1 className="text-4xl font-bold tracking-tight text-[#0F2942] sm:text-5xl lg:text-[3.35rem] lg:leading-[1.12]">
                  Ayush Kumar Chaudhary
                </h1>
                <p className="text-lg font-medium text-slate-700 sm:text-xl">
                  Structured decision-making, dependable event &amp; task coordination, and clear professional communication.
                </p>
              </div>

              <p className="max-w-2xl text-base leading-relaxed text-slate-600">
                Business Administration student with hands-on experience coordinating campus and federation events, managing professional tasks, and applying foundational skills across business operations, human resources, and digital marketing.
              </p>

              <div className="flex flex-wrap items-center gap-3.5 pt-1">
                <button
                  type="button"
                  onClick={() => scrollToSection('certifications')}
                  className="inline-flex items-center gap-2 rounded-lg bg-[#0F2942] px-5 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-[#183B5E]"
                >
                  Explore Credentials
                  <ArrowRight className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={() => setCvModalOpen(true)}
                  className="inline-flex items-center gap-2 rounded-lg border border-slate-300 bg-white px-5 py-3 text-sm font-semibold text-[#0F2942] shadow-sm transition hover:border-slate-400 hover:bg-slate-50"
                >
                  <Download className="h-4 w-4 text-[#2563EB]" />
                  Download Resume
                </button>
                <button
                  type="button"
                  onClick={() => scrollToSection('contact')}
                  className="inline-flex items-center gap-2 rounded-lg px-4 py-3 text-sm font-semibold text-slate-700 transition hover:bg-slate-100"
                >
                  Contact Details
                </button>
              </div>

              <div className="grid grid-cols-3 gap-4 border-t border-slate-200/90 pt-6">
                <div>
                  <p className="text-2xl font-bold text-[#0F2942]">16+</p>
                  <p className="text-xs font-medium text-slate-500">Certificates &amp; Events</p>
                </div>
                <div>
                  <p className="text-2xl font-bold text-[#0F2942]">70%</p>
                  <p className="text-xs font-medium text-slate-500">Class 10 Score</p>
                </div>
                <div>
                  <p className="text-2xl font-bold text-[#0F2942]">DBA</p>
                  <p className="text-xs font-medium text-slate-500">Business Admin (Pursuing)</p>
                </div>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="mx-auto max-w-sm rounded-2xl border border-slate-200/90 bg-white p-4 shadow-lg shadow-slate-900/5">
                <div className="relative aspect-[4/5] w-full overflow-hidden rounded-xl bg-slate-100">
                  {!portraitError ? (
                    <img
                      src="./ayush-portrait.jpeg"
                      alt="Ayush Kumar Chaudhary portrait"
                      onError={() => setPortraitError(true)}
                      className="h-full w-full object-cover object-top"
                    />
                  ) : (
                    <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-[#0F2942] to-[#1E40AF] p-6 text-center text-white">
                      <span className="mb-3 flex h-20 w-20 items-center justify-center rounded-full border border-white/25 bg-white/10 text-2xl font-bold">
                        AC
                      </span>
                      <p className="text-lg font-semibold">Ayush Kumar Chaudhary</p>
                      <p className="mt-1 text-xs text-blue-100">Business Analyst • Bihar, India</p>
                    </div>
                  )}
                </div>
                <div className="mt-4 flex items-center justify-between border-t border-slate-100 pt-3.5 text-xs text-slate-600">
                  <div>
                    <p className="font-semibold text-[#0F2942]">Ayush Kumar Chaudhary</p>
                    <p>Wissen Student Organisation Member</p>
                  </div>
                  <span className="rounded-md bg-emerald-50 px-2.5 py-1 font-semibold text-emerald-700">
                    Open to Roles
                  </span>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section id="about" className="border-b border-slate-200/80 bg-white py-16 sm:py-20">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <div
              data-reveal
              className="grid grid-cols-1 gap-10 opacity-0 translate-y-6 transition-all duration-700 lg:grid-cols-12"
            >
              <div className="lg:col-span-5">
                <p className="text-xs font-bold uppercase tracking-widest text-[#2563EB]">
                  About Profile
                </p>
                <h2 className="mt-2 text-3xl font-bold tracking-tight text-[#0F2942] sm:text-4xl">
                  Practical judgment paired with dependable execution.
                </h2>
                <p className="mt-4 text-sm leading-relaxed text-slate-600">
                  Currently pursuing a Diploma in Business Administration while building real-world coordination experience across student events, team initiatives, and structured business fundamentals.
                </p>
              </div>

              <div className="space-y-4 text-base leading-relaxed text-slate-700 lg:col-span-7">
                <p>
                  I am <strong>Ayush Kumar Chaudhary</strong> from <strong>Bihar</strong>, an aspiring Business Analyst focused on turning everyday operational challenges into clear, organized workflows. I bring strong decision-making skills and a calm, structured approach when coordinating professional tasks and multi-person events.
                </p>
                <p>
                  Through my involvement with the <strong>Wissen Student Organisation</strong> and event coordination across initiatives like Sports Mania 4.0, Sports Mania 5.0, PTTA Federation, Chatra Sansad 2025, Reimagine, and Youth Vibe, I have learned how to align people, manage timelines, and resolve issues promptly.
                </p>
                <p>
                  My learning spans Human Resource Management, digital marketing, entrepreneurship, conflict resolution, interpersonal communication, time management, and AI-assisted workflow building—giving me a well-rounded foundation for entry-level business analysis and operations roles.
                </p>
              </div>
            </div>
          </div>
        </section>

        <section id="education" className="border-b border-slate-200/80 bg-[#F8FAFC] py-16 sm:py-20">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <div
              data-reveal
              className="max-w-2xl opacity-0 translate-y-6 transition-all duration-700"
            >
              <p className="text-xs font-bold uppercase tracking-widest text-[#2563EB]">
                Academic Background
              </p>
              <h2 className="mt-2 text-3xl font-bold tracking-tight text-[#0F2942] sm:text-4xl">
                Education
              </h2>
              <p className="mt-3 text-sm text-slate-600">
                Core business administration studies and secondary schooling foundation.
              </p>
            </div>

            <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
              <div
                data-reveal
                className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm opacity-0 translate-y-6 transition-all duration-700"
              >
                <div className="flex items-start justify-between gap-4">
                  <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-blue-50 text-[#2563EB]">
                    <GraduationCap className="h-5 w-5" />
                  </div>
                  <span className="rounded-full bg-blue-50 px-3 py-1 text-xs font-semibold text-[#0F2942]">
                    Pursuing
                  </span>
                </div>
                <h3 className="mt-5 text-xl font-bold text-[#0F2942]">
                  Diploma in Business Administration
                </h3>
                <p className="mt-1 text-sm font-medium text-slate-600">
                  Business Management, Operations &amp; Organizational Fundamentals
                </p>
                <p className="mt-4 border-t border-slate-100 pt-4 text-xs font-medium text-slate-500">
                  Status: Currently Pursuing
                </p>
              </div>

              <div
                data-reveal
                className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm opacity-0 translate-y-6 transition-all duration-700"
              >
                <div className="flex items-start justify-between gap-4">
                  <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-slate-100 text-[#0F2942]">
                    <BookOpen className="h-5 w-5" />
                  </div>
                  <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-700">
                    Score: 70%
                  </span>
                </div>
                <h3 className="mt-5 text-xl font-bold text-[#0F2942]">
                  Class 10 (Secondary School)
                </h3>
                <p className="mt-1 text-sm font-medium text-slate-600">
                  DAV Public School
                </p>
                <p className="mt-4 border-t border-slate-100 pt-4 text-xs font-medium text-slate-500">
                  Academic Score: 70%
                </p>
              </div>
            </div>
          </div>
        </section>

        <section id="skills" className="border-b border-slate-200/80 bg-white py-16 sm:py-20">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <div
              data-reveal
              className="max-w-2xl opacity-0 translate-y-6 transition-all duration-700"
            >
              <p className="text-xs font-bold uppercase tracking-widest text-[#2563EB]">
                Capabilities &amp; Tools
              </p>
              <h2 className="mt-2 text-3xl font-bold tracking-tight text-[#0F2942] sm:text-4xl">
                Core &amp; Technical Skills
              </h2>
              <p className="mt-3 text-sm text-slate-600">
                Practical strengths across decision-making, event &amp; task coordination, communication, and workplace tools.
              </p>
            </div>

            <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
              {SKILL_CATEGORIES.map((category) => (
                <div
                  key={category.title}
                  data-reveal
                  className="rounded-xl border border-slate-200 bg-[#F8FAFC] p-6 opacity-0 translate-y-6 transition-all duration-700 hover:border-slate-300 hover:bg-white hover:shadow-sm"
                >
                  <h3 className="text-lg font-bold text-[#0F2942]">{category.title}</h3>
                  <p className="mt-1 text-xs text-slate-500">{category.subtitle}</p>
                  <div className="mt-4 flex flex-wrap gap-2">
                    {category.items.map((skill) => (
                      <span
                        key={skill}
                        className="rounded-md border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>

            <div
              data-reveal
              className="mt-10 rounded-2xl border border-slate-200 bg-[#F8FAFC] p-6 opacity-0 translate-y-6 transition-all duration-700 sm:p-8"
            >
              <div className="mb-6">
                <h3 className="text-xl font-bold text-[#0F2942]">
                  Digital &amp; Technical Capabilities
                </h3>
                <p className="mt-1 text-xs text-slate-600">
                  Focused strictly on verified coursework, event coordination tools, and active learning areas.
                </p>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {TECHNICAL_SKILLS.map((tech) => (
                  <div
                    key={tech.name}
                    className="rounded-xl border border-slate-200 bg-white p-4 shadow-2xs"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <h4 className="text-sm font-bold text-[#0F2942]">{tech.name}</h4>
                      <span className="rounded bg-blue-50 px-2 py-0.5 text-[11px] font-semibold text-[#2563EB]">
                        {tech.status}
                      </span>
                    </div>
                    <p className="mt-2 text-xs leading-relaxed text-slate-600">{tech.context}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section
          id="certifications"
          className="border-b border-slate-200/80 bg-[#F8FAFC] py-16 sm:py-20"
        >
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
              <div>
                <p className="text-xs font-bold uppercase tracking-widest text-[#2563EB]">
                  Verified Credentials &amp; Events
                </p>
                <h2 className="mt-2 text-3xl font-bold tracking-tight text-[#0F2942] sm:text-4xl">
                  Certifications &amp; Event Coordination
                </h2>
                <p className="mt-2 max-w-2xl text-sm text-slate-600">
                  Certificates and event coordination milestones across Coursera, atingi, Udemy, Cero.ai, PTTA Federation, and campus initiatives.
                </p>
              </div>

              <div className="flex flex-wrap gap-2">
                {certCategories.map((cat) => (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setCertFilter(cat)}
                    className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition ${
                      certFilter === cat
                        ? 'bg-[#0F2942] text-white'
                        : 'border border-slate-200 bg-white text-slate-600 hover:border-slate-300 hover:text-[#0F2942]'
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </div>

            <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {filteredCertifications.map((cert) => (
                <div
                  key={`${cert.title}-${cert.issuer}`}
                  data-reveal
                  className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-5 shadow-2xs opacity-0 translate-y-6 transition-all duration-500 hover:border-blue-200 hover:shadow-sm"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="inline-flex items-center gap-1.5 text-xs font-bold text-[#2563EB]">
                        <Award className="h-4 w-4" />
                        {cert.issuer}
                      </span>
                      <span className="rounded bg-slate-100 px-2 py-0.5 text-[11px] font-medium text-slate-600">
                        {cert.category}
                      </span>
                    </div>
                    <h3 className="mt-3 text-base font-bold text-[#0F2942]">{cert.title}</h3>
                    <p className="mt-2 text-xs leading-relaxed text-slate-600">{cert.note}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="interests" className="border-b border-slate-200/80 bg-white py-16 sm:py-20">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <div
              data-reveal
              className="max-w-2xl opacity-0 translate-y-6 transition-all duration-700"
            >
              <p className="text-xs font-bold uppercase tracking-widest text-[#2563EB]">
                Growth &amp; Focus Areas
              </p>
              <h2 className="mt-2 text-3xl font-bold tracking-tight text-[#0F2942] sm:text-4xl">
                Achievements, Learning &amp; Interests
              </h2>
            </div>

            <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-2">
              {ACHIEVEMENTS_AND_LEARNING.map((item) => (
                <div
                  key={item.title}
                  data-reveal
                  className="rounded-xl border border-slate-200 bg-[#F8FAFC] p-5 opacity-0 translate-y-6 transition-all duration-700"
                >
                  <div className="flex items-start gap-3">
                    <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[#2563EB]" />
                    <div>
                      <h3 className="text-base font-bold text-[#0F2942]">{item.title}</h3>
                      <p className="mt-1.5 text-sm leading-relaxed text-slate-600">{item.detail}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {INTERESTS.map((interest) => {
                const IconComponent = interest.icon;
                return (
                  <div
                    key={interest.title}
                    data-reveal
                    className="rounded-xl border border-slate-200 bg-white p-5 shadow-2xs opacity-0 translate-y-6 transition-all duration-700 hover:border-slate-300 hover:shadow-sm"
                  >
                    <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-blue-50 text-[#2563EB]">
                      <IconComponent className="h-5 w-5" />
                    </div>
                    <h3 className="mt-4 text-base font-bold text-[#0F2942]">{interest.title}</h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-slate-600">
                      {interest.description}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        <section id="contact" className="bg-[#F8FAFC] py-16 sm:py-20">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <div className="max-w-2xl">
              <p className="text-xs font-bold uppercase tracking-widest text-[#2563EB]">
                Get In Touch
              </p>
              <h2 className="mt-2 text-3xl font-bold tracking-tight text-[#0F2942] sm:text-4xl">
                Connect with Ayush Kumar Chaudhary
              </h2>
              <p className="mt-3 text-sm text-slate-600">
                Available for entry-level Business Analyst, operations support, coordination, and management trainee opportunities.
              </p>
            </div>

            <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12">
              <div className="space-y-4 lg:col-span-5">
                <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-2xs">
                  <div className="flex items-center justify-between gap-3">
                    <div className="flex items-center gap-3">
                      <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-blue-50 text-[#2563EB]">
                        <Mail className="h-5 w-5" />
                      </div>
                      <div>
                        <p className="text-xs font-medium text-slate-500">Email</p>
                        <a
                          href="mailto:ayushchaudhary90457@gmail.com"
                          className="text-sm font-semibold text-[#0F2942] hover:underline"
                        >
                          ayushchaudhary90457@gmail.com
                        </a>
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() => handleCopy('ayushchaudhary90457@gmail.com', 'email')}
                      className="inline-flex items-center gap-1 rounded-md border border-slate-200 px-2.5 py-1.5 text-xs font-medium text-slate-600 hover:bg-slate-50"
                    >
                      <Copy className="h-3.5 w-3.5" />
                      {copiedField === 'email' ? 'Copied' : 'Copy'}
                    </button>
                  </div>
                </div>

                <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-2xs">
                  <div className="flex items-center justify-between gap-3">
                    <div className="flex items-center gap-3">
                      <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-blue-50 text-[#2563EB]">
                        <Phone className="h-5 w-5" />
                      </div>
                      <div>
                        <p className="text-xs font-medium text-slate-500">Phone</p>
                        <a
                          href="tel:+916202775297"
                          className="text-sm font-semibold text-[#0F2942] hover:underline"
                        >
                          +91 6202775297
                        </a>
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() => handleCopy('6202775297', 'phone')}
                      className="inline-flex items-center gap-1 rounded-md border border-slate-200 px-2.5 py-1.5 text-xs font-medium text-slate-600 hover:bg-slate-50"
                    >
                      <Copy className="h-3.5 w-3.5" />
                      {copiedField === 'phone' ? 'Copied' : 'Copy'}
                    </button>
                  </div>
                </div>

                <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-2xs">
                  <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-blue-50 text-[#2563EB]">
                      <MapPin className="h-5 w-5" />
                    </div>
                    <div>
                      <p className="text-xs font-medium text-slate-500">Location</p>
                      <p className="text-sm font-semibold text-[#0F2942]">Bihar, India</p>
                    </div>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => setCvModalOpen(true)}
                  className="flex w-full items-center justify-between rounded-xl border border-slate-200 bg-white p-5 text-left shadow-2xs transition hover:border-blue-200"
                >
                  <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#0F2942] text-white">
                      <Download className="h-5 w-5" />
                    </div>
                    <div>
                      <p className="text-sm font-bold text-[#0F2942]">Open Resume / PDF View</p>
                      <p className="text-xs text-slate-500">Preview or print/save CV as PDF</p>
                    </div>
                  </div>
                  <ExternalLink className="h-4 w-4 text-slate-400" />
                </button>
              </div>

              <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-2xs lg:col-span-7 sm:p-8">
                <h3 className="text-lg font-bold text-[#0F2942]">Send a Direct Message</h3>
                <p className="mt-1 text-xs text-slate-500">
                  Fill out the form below to compose an email directly to Ayush.
                </p>

                <form onSubmit={handleFormSubmit} noValidate className="mt-6 space-y-4">
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div>
                      <label htmlFor="contact-name" className="block text-xs font-semibold text-slate-700">
                        Your Name
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        className="mt-1.5 w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm text-slate-900 focus:border-[#2563EB] focus:outline-none"
                        placeholder="Enter your name"
                      />
                      {formErrors.name && (
                        <p className="mt-1 text-xs font-medium text-red-600">{formErrors.name}</p>
                      )}
                    </div>

                    <div>
                      <label htmlFor="contact-email" className="block text-xs font-semibold text-slate-700">
                        Your Email
                      </label>
                      <input
                        id="contact-email"
                        type="email"
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        className="mt-1.5 w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm text-slate-900 focus:border-[#2563EB] focus:outline-none"
                        placeholder="you@example.com"
                      />
                      {formErrors.email && (
                        <p className="mt-1 text-xs font-medium text-red-600">{formErrors.email}</p>
                      )}
                    </div>
                  </div>

                  <div>
                    <label htmlFor="contact-subject" className="block text-xs font-semibold text-slate-700">
                      Subject
                    </label>
                    <input
                      id="contact-subject"
                      type="text"
                      value={formData.subject}
                      onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                      className="mt-1.5 w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm text-slate-900 focus:border-[#2563EB] focus:outline-none"
                      placeholder="Opportunity, collaboration, or inquiry"
                    />
                    {formErrors.subject && (
                      <p className="mt-1 text-xs font-medium text-red-600">{formErrors.subject}</p>
                    )}
                  </div>

                  <div>
                    <label htmlFor="contact-message" className="block text-xs font-semibold text-slate-700">
                      Message
                    </label>
                    <textarea
                      id="contact-message"
                      rows={4}
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      className="mt-1.5 w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm text-slate-900 focus:border-[#2563EB] focus:outline-none"
                      placeholder="Write your message here..."
                    />
                    {formErrors.message && (
                      <p className="mt-1 text-xs font-medium text-red-600">{formErrors.message}</p>
                    )}
                  </div>

                  {formNotice && (
                    <div className="rounded-lg border border-blue-200 bg-blue-50 px-4 py-3 text-xs font-medium text-[#0F2942]">
                      {formNotice}
                    </div>
                  )}

                  <button
                    type="submit"
                    className="inline-flex items-center gap-2 rounded-lg bg-[#0F2942] px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-[#183B5E]"
                  >
                    <Send className="h-4 w-4" />
                    Send Message
                  </button>
                </form>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-slate-200 bg-white py-8">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-4 text-center text-xs text-slate-500 sm:flex-row sm:px-6 sm:text-left lg:px-8">
          <p>© {new Date().getFullYear()} Ayush Kumar Chaudhary. All rights reserved.</p>
          <p>Bihar, India • ayushchaudhary90457@gmail.com • +91 6202775297</p>
        </div>
      </footer>

      {showBackToTop && (
        <button
          type="button"
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          aria-label="Back to top"
          className="fixed bottom-6 right-6 z-40 flex h-11 w-11 items-center justify-center rounded-full bg-[#0F2942] text-white shadow-lg transition hover:bg-[#183B5E]"
        >
          <ChevronUp className="h-5 w-5" />
        </button>
      )}

      {cvModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 p-4 backdrop-blur-xs">
          <div className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-slate-200 bg-white p-6 shadow-xl sm:p-8">
            <div className="flex items-start justify-between gap-4 border-b border-slate-200 pb-4">
              <div>
                <h3 className="text-2xl font-bold text-[#0F2942]">Ayush Kumar Chaudhary</h3>
                <p className="text-sm font-medium text-[#2563EB]">
                  Aspiring Business Analyst • Diploma in Business Administration (Pursuing)
                </p>
                <p className="mt-1 text-xs text-slate-600">
                  Bihar, India • Phone: 6202775297 • Email: ayushchaudhary90457@gmail.com
                </p>
              </div>
              <button
                type="button"
                onClick={() => setCvModalOpen(false)}
                aria-label="Close resume preview"
                className="rounded-lg border border-slate-200 p-2 text-slate-600 hover:bg-slate-50"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="mt-5 space-y-5 text-sm text-slate-700">
              <div>
                <h4 className="text-xs font-bold uppercase tracking-wider text-[#0F2942]">
                  Summary
                </h4>
                <p className="mt-1.5 leading-relaxed">
                  Motivated Business Administration student with strong decision-making abilities, event and task coordination experience, and training in HRM, digital marketing, entrepreneurship, conflict resolution, interpersonal communication, and time management. Active member of Wissen Student Organisation.
                </p>
              </div>

              <div>
                <h4 className="text-xs font-bold uppercase tracking-wider text-[#0F2942]">
                  Education
                </h4>
                <ul className="mt-1.5 list-disc space-y-1 pl-5">
                  <li>Diploma in Business Administration — Pursuing</li>
                  <li>Class 10 (DAV Public School) — 70%</li>
                </ul>
              </div>

              <div>
                <h4 className="text-xs font-bold uppercase tracking-wider text-[#0F2942]">
                  Key Skills
                </h4>
                <p className="mt-1.5 leading-relaxed">
                  Decision Making, Event &amp; Task Coordination, Time Management, Professional &amp; Interpersonal Communication, Conflict Management, Manipulation Awareness, Business Administration, HRM Fundamentals, Digital Marketing.
                </p>
              </div>

              <div>
                <h4 className="text-xs font-bold uppercase tracking-wider text-[#0F2942]">
                  Certifications &amp; Event Coordination
                </h4>
                <ul className="mt-1.5 list-disc space-y-1 pl-5 text-xs">
                  <li>Coursera: HRM Certificate</li>
                  <li>atingi: Digital Marketing; Conflict Management and Resolution; Digital Safety and Security; Interpersonal Communication</li>
                  <li>Udemy: Diploma Course in HRM; Introduction of Entrepreneurship; Time Management</li>
                  <li>Cero.ai: Vibe Coding Participant</li>
                  <li>Event Coordination &amp; Participation: PTTA Federation, Sports Mania 4.0, Sports Mania 5.0, Chatra Sansad 2025, Reimagine, Youth Vibe, and additional event management certificates</li>
                </ul>
              </div>
            </div>

            <div className="mt-6 flex flex-wrap items-center justify-end gap-3 border-t border-slate-200 pt-4">
              <button
                type="button"
                onClick={() => window.print()}
                className="inline-flex items-center gap-2 rounded-lg bg-[#0F2942] px-4 py-2 text-sm font-semibold text-white hover:bg-[#183B5E]"
              >
                <Printer className="h-4 w-4" />
                Print / Save as PDF
              </button>
              <button
                type="button"
                onClick={() => setCvModalOpen(false)}
                className="rounded-lg border border-slate-300 px-4 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-50"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;