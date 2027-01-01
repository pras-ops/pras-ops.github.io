

import React, { useEffect, useState, useRef, lazy, Suspense } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { Github, Linkedin, Mail, Menu, X, ChevronDown, Brain, ArrowRight, Eye, Shield, Layers, FileText, Zap, Target } from 'lucide-react';
import { useNavigate, Link } from 'react-router-dom';
import TiltCard from '../TiltCard';
import EmailMenu from '../EmailMenu';

// Lazy-load Three.js background — keeps it off the critical rendering path so the page paints fast
const HeroBackground = lazy(() => import('../NetworkBackground'));

const PortfolioPage: React.FC = () => {
  const [activeSection, setActiveSection] = useState('hero');
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [showAllPosts, setShowAllPosts] = useState(false);
  const navigate = useNavigate();
  const { scrollYProgress } = useScroll();

  // Scroll Parallax and Fallback Progress Bar Setup
  const progressBarRef = useRef<HTMLDivElement>(null);
  const heroOpacity = useTransform(scrollYProgress, [0, 0.25], [1, 0]);
  const heroY = useTransform(scrollYProgress, [0, 0.25], [0, -60]);

  useEffect(() => {
    if (typeof window !== 'undefined' && progressBarRef.current && !window.CSS?.supports?.('animation-timeline', 'scroll()')) {
      const handleScroll = () => {
        const totalHeight = document.documentElement.scrollHeight - window.innerHeight;
        if (totalHeight > 0) {
          const progress = window.scrollY / totalHeight;
          if (progressBarRef.current) {
            progressBarRef.current.style.transform = `scaleX(${progress})`;
          }
        }
      };

      window.addEventListener('scroll', handleScroll);
      handleScroll();
      return () => window.removeEventListener('scroll', handleScroll);
    }
  }, []);

  const navItems = [
    { id: 'projects', label: 'Projects' },
    { id: 'about', label: 'About' },
    { id: 'contact', label: 'Contact' }
  ];

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
    setIsMenuOpen(false);
  };

  useEffect(() => {
    const handleScroll = () => {
      const sections = ['hero', 'about', 'projects', 'skills', 'blog', 'contact'];
      const scrollPosition = window.scrollY + 100;
      for (const section of sections) {
        const element = document.getElementById(section);
        if (element) {
          const { offsetTop, offsetHeight } = element;
          if (scrollPosition >= offsetTop && scrollPosition < offsetTop + offsetHeight) {
            setActiveSection(section);
            break;
          }
        }
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const skillGroups = [
    { label: 'AI & Agents',            items: ['MCP', 'LLM Agents', 'RAG', 'LLM Evaluation', 'Claude API', 'OpenAI API', 'Gemini'] },
    { label: 'Languages & Frameworks', items: ['Python', 'FastAPI', 'Django', 'React', 'TypeScript', 'Java'] },
    { label: 'Automation',             items: ['n8n', 'Playwright', 'Selenium', 'Google Apps Script'] },
    { label: 'Data & Cloud',           items: ['SQL', 'PostgreSQL', 'GCP', 'AWS', 'Docker', 'Grafana', 'Tableau'] },
  ];

  const projects: Array<{
    title: string; description: string; tech: string[]; category: string;
    type: 'professional' | 'personal'; metric?: string;
    github?: string; demo?: string; route?: string;
  }> = [
    // ── Professional work ────────────────────────────────────────────
    {
      title: 'Financial Reconciliation Engine',
      description: 'A US client was losing $45K a month to errors in manual transaction reconciliation. I built a validation pipeline that pulls records with SQL, cross-checks them against external portals with Selenium, and flags every mismatch. Overpayments fell to $10K a month. I also built the forecasting models and documented the process for the operations team.',
      tech: ['Python', 'SQL', 'Selenium'],
      category: 'Finance Automation',
      type: 'professional',
      metric: '$45K → $10K monthly overpayments',
    },
    {
      title: 'MCP Marketing Intelligence Platform',
      description: 'Designed and shipped an MCP server on GCP Cloud Run that gives AI agents 100+ marketing tools. Set up access controls, memory and documentation for the rollout, and kept it within a fixed monthly budget. Alongside it, built n8n automations and image and video pipelines (Imagen, Veo) for ad creative, and mentored an intern who shipped six production automations.',
      tech: ['MCP', 'Python', 'GCP Cloud Run', 'n8n'],
      category: 'AI Infrastructure',
      type: 'professional',
      metric: '100+ tools',
    },
    {
      title: 'Omnichannel AI Quoting Engine',
      description: 'Customer enquiries arrived through Gmail, WhatsApp and the website, and each one needed a quote. I built one pipeline that collects them all, uses an LLM to work out what the customer is asking for, and turns the request into a quote.',
      tech: ['LLMs', 'Gmail', 'WhatsApp', 'Web forms'],
      category: 'AI Automation',
      type: 'professional',
      metric: 'Enquiry to quote',
    },
    {
      title: 'Interest-Free Credit Approval System',
      description: 'A UAE company offers customers an interest-free credit line, in line with Sharia rules. Lenders working this way earn no interest and typically cannot keep late fees, so the check before approval matters most. I built the system that checks the documents each customer agrees to share, assesses whether they can afford to repay, and connects several separate systems into one workflow that ends in an approval decision.',
      tech: ['Document verification', 'Affordability checks', 'Systems integration'],
      category: 'FinTech',
      type: 'professional',
      metric: 'Sharia-compliant credit',
    },
    // ── Products and open source ──────────────────────────────────────────────────
    {
      title: 'RRL — Retrieval Reputation Layer',
      description: 'Learns from verified outcomes which documents or agent tools actually work, and ranks them accordingly. Benchmarked on live MCP servers with poisoned and flaky tools, with the cases where simpler methods win reported too. On PyPI, with LangChain and LlamaIndex adapters.',
      github: 'https://github.com/pras-ops/retrieval-reputation-layer',
      route: '/cag',
      tech: ['Python', 'FastAPI', 'Thompson Sampling', 'PyPI'],
      category: 'Applied AI · Evaluation',
      type: 'personal',
    },
    {
      title: 'ScrapeWizard',
      description: 'Python CLI that finds the repeating data on a web page, names the fields and saves them with a small recipe you can run again. No AI key needed. Recipes report what changed and repair themselves when a site changes. 40+ GitHub stars.',
      github: 'https://github.com/pras-ops/ScrapeWizard',
      route: '/scrape-wizard',
      tech: ['Python', 'CLI', 'YAML recipes', 'Playwright'],
      category: 'Web Scraping CLI',
      type: 'personal',
    },
    {
      title: 'Folioflight',
      description: 'Chrome extension that fills job applications from your profile on Workday, Greenhouse, Lever and 80+ job sites, and tracks which resume version you sent. Its local AI only chooses among your own data.',
      demo: 'https://chromewebstore.google.com/detail/folioflight-%E2%80%94-private-aut/hjilobbnknlplgpijpfcbljnmafgfgic',
      route: '/folioflight',
      tech: ['TypeScript', 'React', 'Chrome MV3', 'Local AI'],
      category: 'Web Extension',
      type: 'personal',
    },
    {
      title: 'Browser PII Shield',
      description: 'JavaScript SDK that strips personal data from prompts before they leave the browser, then restores the original values in the reply. Instant regex checks, plus an optional local model running on WebGPU.',
      github: 'https://github.com/pras-ops/redactkit',
      route: '/browser-pii-shield',
      tech: ['JavaScript', 'WebGPU', 'WebLLM'],
      category: 'Privacy SDK',
      type: 'personal',
    },
    {
      title: 'Transcript Extractor',
      description: 'Chrome extension that turns video lectures from Udemy, Coursera and YouTube into searchable, annotated study notes, and exports them in 10 formats. Makes no network requests. 390+ users on the Chrome Web Store.',
      demo: 'https://chromewebstore.google.com/detail/transcript-extractor/fjohldgflidaghednclaijiafmchlnbh',
      github: 'https://github.com/pras-ops/udemy-transcript-extractor',
      route: '/transcript-extractor',
      tech: ['React 19', 'TypeScript', 'Manifest V3', 'Model2Vec'],
      category: 'Web Extension',
      type: 'personal',
    },
  ];

  const moreWork = [
    {
      title: 'Ads account monitoring',
      result: '100+ accounts',
      description: 'A Google Apps Script system that checks the health of Meta and Google Ads accounts and alerts the right team. It replaced daily manual checks.',
      tech: 'Google Apps Script, Meta Ads, Google Ads',
    },
    {
      title: 'AI lead generation engine',
      result: 'Higher email reply rates',
      description: 'Finds companies that match set criteria, qualifies and scores them, and prepares the leads for personalized outreach.',
      tech: 'n8n, OpenAI API, Google Maps',
    },
    {
      title: 'Asset management system',
      result: '50% less audit time',
      description: 'Led the build of a web app that replaced error-prone spreadsheets, with single sign-on and role-based access. Hosting costs about $15 a month.',
      tech: 'React, Django, PostgreSQL, Docker, AWS',
    },
    {
      title: 'Platform monitoring and QA automation',
      result: '80% less manual monitoring',
      description: 'Scripts that watch client dashboards for unusual data and alert the operations team, plus regression test suites for a streaming platform.',
      tech: 'Python, Selenium, Playwright, Java, TestNG',
    },
  ];

  return (
    <div className="min-h-screen grain bg-background text-foreground font-sans">
      {/* Scroll Progress Bar */}
      <div ref={progressBarRef} className="scroll-progress-bar" aria-hidden="true" />

      {/* 3D Network Background — loads after page paint, never blocks LCP */}
      <Suspense fallback={null}>
        <HeroBackground />
      </Suspense>

      {/* Overlay Gradient for depth */}
      <div className="fixed inset-0 pointer-events-none z-0 bg-gradient-to-b from-transparent via-background/50 to-background" />

      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 transition-all duration-300 border-b border-border nav-glass">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-lg grid place-items-center font-mono font-bold bg-primary/10 border border-primary/30 text-primary">
                PJ
              </div>
              <span className="font-semibold text-lg tracking-tight text-foreground">Prashant Jacob</span>
            </div>

            {/* Desktop Nav */}
            <div className="hidden md:flex items-center space-x-8">
              {navItems.map(item => (
                <button
                  key={item.id}
                  onClick={() => scrollToSection(item.id)}
                  className="text-sm font-medium transition-all hover:text-primary nav-link text-muted-foreground"
                  data-active={activeSection === item.id}
                >
                  {item.label}
                </button>
              ))}
              <button 
                onClick={() => scrollToSection('contact')}
                className="press px-4 py-2 rounded-full bg-primary text-primary-foreground text-sm font-medium border border-primary/20"
              >
                Get in touch
              </button>
            </div>

            {/* Mobile Menu Toggle */}
            <div className="md:hidden flex items-center">
              <button onClick={() => setIsMenuOpen(!isMenuOpen)} className="text-foreground">
                {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Nav Dropdown */}
        {isMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className="md:hidden border-t border-border bg-background"
          >
            {navItems.map(item => (
              <button
                key={item.id}
                onClick={() => scrollToSection(item.id)}
                className="block w-full text-left px-6 py-3 hover:text-primary transition-colors text-muted-foreground hover:bg-white/5"
              >
                {item.label}
              </button>
            ))}
            <div className="px-6 py-3">
              <button 
                onClick={() => scrollToSection('contact')}
                className="press w-full px-4 py-2 rounded-full bg-primary text-primary-foreground text-sm font-medium text-center border border-primary/20"
              >
                Get in touch
              </button>
            </div>
          </motion.div>
        )}
      </nav>

      <main className="relative z-10 pt-20">

        {/* Hero Section */}
        <section id="hero" className="min-h-[85vh] flex flex-col justify-center items-center text-center px-4 relative">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="max-w-4xl mx-auto space-y-8"
          >
            <motion.div style={{ opacity: heroOpacity, y: heroY }} className="space-y-8">
              <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight leading-tight text-foreground">
                Building <span className="text-primary">AI systems</span> and
                <br />
                automating <span className="text-white">real business problems</span>
              </h1>

              <p className="text-xl md:text-2xl max-w-2xl mx-auto font-light text-muted-foreground">
                AI Engineer building production systems, agents, and open-source tools. Based in India.
              </p>

              <div className="flex items-center justify-center gap-2 text-sm md:text-base text-muted-foreground">
                <span>I'm <span className="text-primary font-semibold">Prashant Jacob</span></span>
                <span className="w-1 h-1 rounded-full bg-border" />
                <span>AI Engineer · NIT Warangal</span>
              </div>

              <div className="flex flex-wrap items-center justify-center gap-4 pt-8">
                <button
                  onClick={() => scrollToSection('projects')}
                  className="press px-8 py-3 bg-primary text-primary-foreground rounded-full font-medium shadow-lg shadow-primary/25 hover:shadow-primary/40 hover:brightness-110 transition-all flex items-center gap-2 border border-primary/20"
                >
                  See projects <ArrowRight size={18} />
                </button>
                <button
                  onClick={() => scrollToSection('contact')}
                  className="press px-8 py-3 rounded-full font-medium border border-border hover:border-primary/50 transition-all text-foreground bg-transparent"
                >
                  Get in touch
                </button>
              </div>
            </motion.div>
          </motion.div>

          <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1.5">
            <ChevronDown size={20} className="scroll-cue text-muted-foreground" />
          </div>
        </section>

        {/* Bento Grid Layout Section */}
        <section id="about" className="py-20 px-4 sm:px-6 lg:px-8 max-w-[1400px] mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">

            {/* 1. About Me Profile Card */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="md:col-span-1"
            >
              <TiltCard className="h-full w-full glass-card rounded-xl p-6 flex flex-col items-center justify-center text-center space-y-4">
                <div className="relative w-32 h-32 rounded-full p-[2px] bg-gradient-to-br from-amber-300 via-amber-500 to-amber-700 shadow-lg shadow-primary/20">
                  <div className="w-full h-full rounded-full grid place-items-center bg-background border-4 border-background">
                    <span className="font-mono font-extrabold text-4xl text-primary tracking-tighter select-none">PJ</span>
                  </div>
                </div>
                <div>
                  <h3 className="text-xl font-bold text-white">About Me</h3>
                  <p className="text-sm mt-2 leading-relaxed text-muted-foreground">
                    Based in India (IST). Studied AI and Machine Learning at NIT Warangal.
                  </p>
                </div>
              </TiltCard>
            </motion.div>

            {/* 2. Privacy First / Core Philosophy Card */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="md:col-span-3"
            >
              <TiltCard className="h-full w-full glass-panel rounded-xl p-8 flex flex-col justify-center relative overflow-hidden">
                <div className="absolute top-0 right-0 p-8 opacity-10">
                  <Shield size={120} />
                </div>
                <h3 className="text-2xl font-bold mb-4 text-white">AI Engineer</h3>
                <p className="text-lg max-w-2xl leading-relaxed text-slate-300">
                  I have 3 years of experience turning slow, error-prone manual work into systems that run on their own. That has covered financial reconciliation, QA automation and full-stack web apps. Today I lead AI adoption at an agency, building MCP servers, agent tooling and generative pipelines. I also maintain open-source tools for retrieval, scraping and privacy.
                </p>
                <div className="mt-6 flex gap-4 flex-wrap">
                  <div className="flex items-center gap-2 text-sm text-primary bg-amber-950/30 px-3 py-1 rounded-full border border-amber-900/50">
                    <Brain size={14} /> LLM Systems
                  </div>
                  <div className="flex items-center gap-2 text-sm text-primary bg-amber-950/30 px-3 py-1 rounded-full border border-amber-900/50">
                    <Zap size={14} /> Production Automation
                  </div>
                  <div className="flex items-center gap-2 text-sm text-primary bg-amber-950/30 px-3 py-1 rounded-full border border-amber-900/50">
                    <Shield size={14} /> Open Source
                  </div>
                </div>
              </TiltCard>
            </motion.div>

            {/* 3. Skills Section */}
            <div className="md:col-span-4" id="skills">
              <h3 className="text-2xl font-bold mb-6 text-white">Skills & Technologies</h3>
              <div className="space-y-6">
                {skillGroups.map((g, groupIndex) => (
                  <motion.div
                    key={g.label}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: groupIndex * 0.1, ease: [0.25, 1, 0.5, 1] }}
                    className="grid md:grid-cols-[180px_1fr] gap-4 items-start border-t border-border pt-6"
                  >
                    <div className="section-label">{g.label}</div>
                    <div className="flex flex-wrap gap-2">
                      {g.items.map(i => (
                        <span 
                          key={i} 
                          className="px-3 py-1.5 rounded-lg bg-secondary border border-border text-sm hover:border-primary/40 hover:text-primary transition-colors cursor-default"
                        >
                          {i}
                        </span>
                      ))}
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>

            {/* 4. Projects Section */}
            <div className="md:col-span-4 mt-8" id="projects">

              {/* ── Professional Work ── */}
              <div className="mb-20">
                <h3 className="text-2xl font-bold text-white mb-8">Professional Work</h3>

                {/* Featured: Financial Reconciliation Engine */}
                {projects.filter(p => p.type === 'professional' && p.title === 'Financial Reconciliation Engine').map((project, idx) => (
                  <motion.div key={idx} initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }}>
                    <div className="w-full glass-panel rounded-xl p-8 border border-border bg-card/40 hover:border-primary/30 transition-all mb-6">
                      <div className="flex flex-wrap items-center gap-3 mb-4">
                        <span className="text-xs font-medium text-primary">{project.category}</span>
                        <span className="text-xs font-mono font-semibold text-emerald-400 bg-emerald-400/10 border border-emerald-400/20 px-2.5 py-1 rounded-full">{project.metric}</span>
                      </div>
                      <h4 className="text-2xl font-extrabold text-white mb-3">{project.title}</h4>
                      <p className="text-muted-foreground leading-relaxed mb-6 max-w-3xl">{project.description}</p>
                      <div className="flex flex-wrap gap-2">
                        {project.tech.map(t => <span key={t} className="text-xs font-medium px-2 py-1 rounded text-slate-300 bg-secondary border border-border">{t}</span>)}
                      </div>
                    </div>
                  </motion.div>
                ))}

                {/* Professional grid: 3-col */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                  {projects.filter(p => p.type === 'professional' && p.title !== 'Financial Reconciliation Engine').map((project, idx) => (
                    <motion.div key={idx} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: idx * 0.08, duration: 0.5 }}>
                      <div className="glass-panel rounded-xl p-6 border border-border bg-card/40 hover:border-primary/30 transition-all h-full flex flex-col">
                        <div className="flex flex-wrap justify-between items-start gap-2 mb-3">
                          <span className="text-xs font-medium text-primary">{project.category}</span>
                          {project.metric && <span className="text-xs font-mono text-emerald-400/80 bg-emerald-400/10 px-2 py-0.5 rounded-full">{project.metric}</span>}
                        </div>
                        <h4 className="text-base font-bold text-white mb-2">{project.title}</h4>
                        <p className="text-sm text-muted-foreground leading-relaxed mb-4 flex-1">{project.description}</p>
                        <div className="flex flex-wrap gap-1.5 mt-auto pt-2">
                          {project.tech.map(t => <span key={t} className="text-xs px-2 py-0.5 rounded text-slate-400 bg-secondary border border-border">{t}</span>)}
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>

              {/* ── More work ── */}
              <div className="mb-16">
                <h3 className="text-2xl font-bold text-white mb-6">More work</h3>
                <ul className="glass-panel rounded-xl border border-border bg-card/40 px-6 divide-y divide-border">
                  {moreWork.map(item => (
                    <li key={item.title} className="grid grid-cols-1 md:grid-cols-[16rem_minmax(0,1fr)] gap-x-10 gap-y-2 py-6">
                      <div>
                        <h4 className="text-base font-bold text-white">{item.title}</h4>
                        <p className="text-sm font-medium text-emerald-400 mt-1">{item.result}</p>
                      </div>
                      <div>
                        <p className="text-sm text-muted-foreground leading-relaxed max-w-2xl">{item.description}</p>
                        <p className="text-sm text-slate-400 mt-2">{item.tech}</p>
                      </div>
                    </li>
                  ))}
                </ul>
              </div>

              {/* ── Products & Open Source ── */}
              <div>
                <h3 className="text-2xl font-bold text-white mb-8">Products & Open Source</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                  {projects.filter(p => p.type === 'personal').map((project, idx) => (
                    <motion.div key={idx} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: idx * 0.1, duration: 0.5 }} className="flex">
                      <TiltCard className="w-full glass-panel rounded-xl p-5 hover:border-primary/30 transition-all group flex flex-col bg-card/40 border border-border">
                        <div className="flex justify-between items-start mb-3">
                          <span className="text-xs font-medium text-primary">{project.category}</span>
                          {project.github && <a href={project.github} target="_blank" rel="noreferrer" className="transition-colors text-muted-foreground hover:text-foreground"><Github size={16} /></a>}
                        </div>
                        <h4 className="text-sm font-bold mb-2 text-white">{project.title}</h4>
                        <p className="text-xs leading-relaxed mb-3 text-muted-foreground flex-1">{project.description}</p>
                        <div className="flex flex-wrap gap-1.5 mb-4">
                          {project.tech.map(t => <span key={t} className="text-xs px-1.5 py-0.5 rounded text-slate-400 bg-secondary border border-border">{t}</span>)}
                        </div>
                        <div className="mt-auto">
                          {project.route ? (
                            <Link to={project.route} className="press w-full py-1.5 bg-secondary hover:bg-primary hover:text-primary-foreground rounded-lg text-xs font-medium transition-colors flex items-center justify-center gap-1.5 text-foreground border border-border">
                              <Eye size={13} /> View Details
                            </Link>
                          ) : project.demo ? (
                            <a href={project.demo} target="_blank" rel="noreferrer" className="press w-full py-1.5 bg-secondary hover:bg-primary hover:text-primary-foreground rounded-lg text-xs font-medium transition-colors flex items-center justify-center gap-1.5 text-foreground text-center border border-border">
                              <Eye size={13} /> View Demo
                            </a>
                          ) : project.github ? (
                            <a href={project.github} target="_blank" rel="noreferrer" className="press w-full py-1.5 bg-secondary hover:bg-primary hover:text-primary-foreground rounded-lg text-xs font-medium transition-colors flex items-center justify-center gap-1.5 text-foreground text-center border border-border">
                              <Github size={13} /> View Code
                            </a>
                          ) : null}
                        </div>
                      </TiltCard>
                    </motion.div>
                  ))}
                </div>
              </div>

            </div>

            {/* 5. Blog Teaser Section */}
            <div className="md:col-span-4 mt-12 rounded-xl p-8 border border-border bg-card/20" id="blog">
              <div className="flex flex-col md:flex-row justify-between items-center mb-8 gap-4">
                <div>
                  <h3 className="text-2xl font-bold text-white">Blog & Notes</h3>
                  <p className="text-muted-foreground">Notes on web scraping and shipping browser extensions</p>
                </div>
                <button 
                  onClick={() => setShowAllPosts(!showAllPosts)}
                  className="px-6 py-2 border rounded-full transition-colors text-sm border-border text-slate-300 hover:bg-secondary press"
                >
                  {showAllPosts ? 'Show Less' : 'View All Posts'}
                </button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <TiltCard
                  onClick={() => navigate('/blog/web-scraping-resilience')}
                  className="glass-card rounded-xl p-6 cursor-pointer group h-full"
                >
                  <div className="flex items-center gap-2 text-xs text-muted-foreground mb-3 font-mono">
                    <Shield size={12} className="text-primary/70" /> Web Scraping · 5 min read
                  </div>
                  <h4 className="text-lg font-bold group-hover:text-primary transition-colors text-white flex items-center justify-between">
                    <span>How I Stopped Panicking About Broken Scrapers</span>
                    <ArrowRight size={16} className="opacity-0 group-hover:opacity-100 group-hover:translate-x-1.5 transition-all duration-300 text-primary shrink-0 ml-2" />
                  </h4>
                  <p className="text-sm mt-2 text-muted-foreground">
                    A three-layer defense system for predictable extraction operations.
                  </p>
                </TiltCard>

                <TiltCard
                  onClick={() => navigate('/blog/chrome-web-store-review')}
                  className="glass-card rounded-xl p-6 cursor-pointer group h-full"
                >
                  <div className="flex items-center gap-2 text-xs text-muted-foreground mb-3 font-mono">
                    <Zap size={12} className="text-primary/70" /> Chrome Extension · 4 min read
                  </div>
                  <h4 className="text-lg font-bold group-hover:text-primary transition-colors text-white flex items-center justify-between">
                    <span>The Waiting Game: Handling Store Reviews</span>
                    <ArrowRight size={16} className="opacity-0 group-hover:opacity-100 group-hover:translate-x-1.5 transition-all duration-300 text-primary shrink-0 ml-2" />
                  </h4>
                  <p className="text-sm mt-2 text-muted-foreground">
                    How to optimize your extension for faster approval (under 48h).
                  </p>
                </TiltCard>

                {showAllPosts && (
                  <TiltCard
                    onClick={() => navigate('/blog/strategic-web-scraping')}
                    className="glass-card rounded-xl p-6 cursor-pointer group h-full"
                  >
                    <div className="flex items-center gap-2 text-xs text-muted-foreground mb-3 font-mono">
                      <Target size={12} className="text-primary/70" /> Web Scraping · 6 min read
                    </div>
                    <h4 className="text-lg font-bold group-hover:text-primary transition-colors text-white flex items-center justify-between">
                      <span>Strategic Web Scraping: Choosing Approaches</span>
                      <ArrowRight size={16} className="opacity-0 group-hover:opacity-100 group-hover:translate-x-1.5 transition-all duration-300 text-primary shrink-0 ml-2" />
                    </h4>
                    <p className="text-sm mt-2 text-muted-foreground">
                      How to match the right approach to your target and test limits proactively.
                    </p>
                  </TiltCard>
                )}
              </div>
            </div>

            {/* 6. Footer / Check Me Out */}
            <div className="md:col-span-4 mt-8 flex flex-col items-center justify-center py-12 space-y-6" id="contact">
              <h3 className="text-3xl font-bold text-white">Get in touch</h3>
              <p className="text-muted-foreground max-w-lg text-center text-base">
                Open to AI engineering roles and technical conversations. Based in India (IST).
              </p>
              <div className="flex gap-4">
                <EmailMenu label="Email Prashant" side="top" align="center" className="press p-4 rounded-full text-white hover:bg-primary/80 bg-slate-800 transition-colors">
                  <Mail size={24} />
                </EmailMenu>
                <a href="https://github.com/pras-ops" target="_blank" rel="noreferrer" className="press p-4 rounded-full text-white hover:bg-slate-700 bg-slate-800 transition-colors" title="GitHub">
                  <Github size={24} />
                </a>
                <a href="https://linkedin.com/in/prashant--j" target="_blank" rel="noreferrer" className="press p-4 rounded-full text-white hover:bg-blue-700 bg-slate-800 transition-colors" title="LinkedIn">
                  <Linkedin size={24} />
                </a>
              </div>
              <p className="text-sm text-muted-foreground">© {new Date().getFullYear()} Prashant Jacob. Built with React & Three.js.</p>
            </div>

          </div>
        </section>
      </main>
    </div>
  );
};

export default PortfolioPage;