import React, { useEffect } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Mail, Github, Linkedin, ArrowRight, ArrowUpRight } from 'lucide-react';

const ease = [0.25, 1, 0.5, 1] as const;

const serviceGroups = [
  {
    title: 'Finance and documents',
    items: [
      { title: 'Transaction reconciliation', desc: "Match your records against bank and vendor data, and get a list of only the ones that don't agree.", built: 'For a US client, this cut monthly overpayments from $45K to $10K.' },
      { title: 'Invoice and document extraction', desc: 'Read invoices, receipts and PDFs as they arrive, pull out the fields you need, and send anything unclear to a person before it is saved.' },
      { title: 'Application checks and approvals', desc: 'Check the documents that come with a credit, vendor or customer application, and take it through to a decision in one workflow.', built: 'I built this for a UAE company that offers interest-free credit. It checks whether each customer can afford to repay.' },
      { title: 'Payment reminders', desc: "Spot unpaid invoices, send polite reminders on a schedule, and tell your team when one needs a phone call." },
      { title: 'Contract and renewal tracking', desc: "Pull key dates and terms out of contracts, and warn the right person before a renewal or deadline." },
    ],
  },
  {
    title: 'Sales and customer messages',
    items: [
      { title: 'Enquiry to quote', desc: 'Collect enquiries from Gmail, WhatsApp and your website, work out what each customer wants, and prepare the quote.', built: 'I built this across all three channels.' },
      { title: 'Lead finding and follow-up', desc: 'Find companies that fit your criteria, score them, and draft a personal first message so no lead goes unanswered.', built: 'I built this with n8n, OpenAI and Google Maps. Email reply rates went up.' },
      { title: 'WhatsApp questions and bookings', desc: 'Answer common questions and take bookings on WhatsApp, and hand the chat to your team when it needs a person.' },
      { title: 'Shared inbox sorting', desc: 'Label incoming email by topic and urgency, draft replies to routine questions, and alert the right person about the rest.' },
      { title: 'Meeting notes to CRM', desc: "Turn call recordings or notes into a summary, update the CRM record, and create the follow-up tasks." },
      { title: 'Review and feedback tracking', desc: "Gather reviews, surveys and support messages, group them by theme, and show what customers mention most." },
    ],
  },
  {
    title: 'Reporting and data',
    items: [
      { title: 'Scheduled reports', desc: 'Pull numbers from your CRM, database and spreadsheets, and deliver the finished report by email or Slack on a schedule.' },
      { title: 'Ad account monitoring', desc: 'Watch every Meta and Google Ads account and alert the right team when one needs attention.', built: 'I built this for 100+ accounts. It replaced daily manual checks.' },
      { title: 'Live CRM dashboard', desc: 'Send leads from Salesforce or another CRM into a dashboard built around the questions your team asks.', built: 'I built this for Salesforce leads.' },
      { title: 'Error dashboard with suggested fixes', desc: 'See errors from all your systems on one screen. Each one comes with a suggested fix, and the dashboard tells you whether it can apply that fix for you.', built: 'I built this as part of an integrated dashboard.' },
      { title: 'All your data in one place', desc: 'Bring your CRM, payments, spreadsheets and website traffic into one database you can report on and ask questions of.' },
      { title: 'Web scraping and enrichment', desc: 'Collect public data from websites and directories, clean it, remove duplicates, and load it where you need it.', built: 'I maintain ScrapeWizard, an open-source tool that collects data from web pages.' },
      { title: 'Website traffic tracking', desc: "Record visits to your site in storage you own, and see them on a dashboard.", built: 'I built one that stores data in Amazon S3 and shows it in Grafana.' },
      { title: 'Price and competitor monitoring', desc: "Check public prices, listings or pages on a schedule, and get an alert when something changes." },
    ],
  },
  {
    title: 'AI for your team',
    items: [
      { title: 'Internal knowledge chat', desc: 'Ask questions about your SOPs, PDFs and Notion pages in Slack or a web page, and get answers that link to the source.' },
      { title: 'Custom MCP servers', desc: 'Connect an AI assistant such as Claude to your CRM, database and internal tools, with control over what it can read and change.', built: 'I built one with 100+ marketing tools, running on Google Cloud.' },
      { title: 'Ad creative pipelines', desc: 'Generate image and video variations for a campaign from one brief, ready for your team to review.', built: 'I built these with Imagen and Veo for client campaigns.' },
      { title: 'AI agents for multi-step tasks', desc: "Give an agent a job such as researching a company or preparing a file, with limits on what it can do and approval where it matters." },
      { title: 'AI features in your product', desc: "Add search, chat, summaries or data extraction to an app you already have." },
      { title: 'Checking AI quality', desc: "Test your AI tool against real examples, so you know how often it is right before customers rely on it.", built: 'My open-source project RRL ranks documents and tools by verified results.' },
    ],
  },
  {
    title: 'Operations and people',
    items: [
      { title: 'Orders and stock', desc: 'Keep orders, stock levels and delivery updates in step across your store, spreadsheets and suppliers.' },
      { title: 'Support tickets', desc: 'Sort new tickets, suggest a reply from your own help articles, and pass urgent ones to the right person.' },
      { title: 'Staff and client onboarding', desc: 'Send the forms, collect the documents, set up the tasks, and chase whatever is missing.' },
      { title: 'Approvals and reminders', desc: 'Route requests to the right person, remind them when they forget, and keep a record of who approved what.' },
    ],
  },
  {
    title: 'Apps, testing and integrations',
    items: [
      { title: 'Website and app testing', desc: 'Run your key user journeys automatically, use AI to spot visual and layout problems, and get failures explained in plain English.', built: 'My monitoring and test automation cut manual monitoring work by 80%.' },
      { title: 'Internal web apps', desc: 'Replace a fragile spreadsheet with a simple app that has secure sign-in and the right access for each role.', built: 'I built an asset tracker that halved audit time and costs about $15 a month to host.' },
      { title: 'Connecting tools that do not talk to each other', desc: "Move data between your apps through their APIs, with n8n or Zapier, or with custom code when there is no ready-made connection." },
      { title: 'Fixing automations that keep breaking', desc: "Find out why an existing script or workflow fails, repair it, and add alerts so you hear about problems first." },
      { title: 'Moving data to a new system', desc: "Clean, match and move records from old software or spreadsheets, then check that nothing was lost." },
    ],
  },
];

const steps = [
  { n: '1', title: 'You describe the task', desc: 'Tell me what your team does by hand today. No jargon needed.' },
  { n: '2', title: 'I send a short plan', desc: 'What I would build, how long it takes, and what it costs.' },
  { n: '3', title: 'I build and test it', desc: 'You see it working on your own data before it goes live.' },
  { n: '4', title: 'You get a handover', desc: 'Clear notes so your team can maintain it and so you are not dependent on me.' },
];

const WorkWithMePage: React.FC = () => {
  useEffect(() => {
    const previous = document.title;
    document.title = 'Business automation | Prashant Jacob';
    return () => { document.title = previous; };
  }, []);

  return (
    <div className="min-h-screen" style={{ fontFamily: "'Hanken Grotesk', sans-serif" }}>

      {/* ── Amber header ───────────────────────────────────────────────── */}
      <div style={{ backgroundColor: '#92400e' }}>
        <nav className="max-w-6xl mx-auto px-6 py-5 flex items-center justify-between">
          <span style={{ fontFamily: "'Bricolage Grotesque', sans-serif", fontWeight: 700, color: '#fef3c7', fontSize: '1.1rem', letterSpacing: '-0.02em' }}>
            Prashant Jacob
          </span>
          <Link
            to="/"
            className="flex items-center gap-1 transition-colors"
            style={{ fontSize: '0.875rem', color: '#fcd34d' }}
            onMouseEnter={e => (e.currentTarget.style.color = '#fef3c7')}
            onMouseLeave={e => (e.currentTarget.style.color = '#fcd34d')}
          >
            Technical portfolio <ArrowUpRight size={14} />
          </Link>
        </nav>

        <div className="max-w-6xl mx-auto px-6 pt-16 pb-20">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease }}
          >
            <div className="inline-flex items-center gap-2 mb-8">
              <span className="w-2 h-2 rounded-full" style={{ backgroundColor: '#4ade80' }} />
              <span style={{ fontSize: '0.875rem', color: '#fcd34d' }}>
                Taking projects now · India (IST)
              </span>
            </div>

            <h1
              style={{
                fontFamily: "'Bricolage Grotesque', sans-serif",
                fontSize: 'clamp(2.5rem, 6vw, 3.75rem)',
                fontWeight: 800,
                color: '#fff',
                lineHeight: 1.1,
                letterSpacing: '-0.03em',
                marginBottom: '1.25rem',
              }}
            >
              Stop doing it<br />manually.
            </h1>

            <p style={{ fontSize: '1.125rem', color: '#fde68a', maxWidth: '36rem', lineHeight: 1.65, marginBottom: '2.5rem' }}>
              I build automations that cut your team's repetitive work, in any department. If your team does it by hand on a computer, it is worth asking about.
            </p>

            <div className="flex flex-wrap gap-4">
              <a
                href="mailto:jacobprashant20@gmail.com"
                className="inline-flex items-center gap-2 transition-colors"
                style={{ background: '#fff', color: '#92400e', fontWeight: 600, padding: '0.75rem 1.5rem', borderRadius: '9999px', fontSize: '0.9rem' }}
                onMouseEnter={e => (e.currentTarget.style.background = '#fef3c7')}
                onMouseLeave={e => (e.currentTarget.style.background = '#fff')}
              >
                Get in touch <ArrowRight size={16} />
              </a>
              <button
                onClick={() => document.getElementById('services')?.scrollIntoView({ behavior: 'smooth' })}
                className="inline-flex items-center gap-2 transition-colors"
                style={{ border: '1px solid #b45309', color: '#fde68a', fontWeight: 500, padding: '0.75rem 1.5rem', borderRadius: '9999px', fontSize: '0.9rem', background: 'transparent', cursor: 'pointer' }}
                onMouseEnter={e => { e.currentTarget.style.borderColor = '#fcd34d'; e.currentTarget.style.color = '#fff'; }}
                onMouseLeave={e => { e.currentTarget.style.borderColor = '#b45309'; e.currentTarget.style.color = '#fde68a'; }}
              >
                See examples
              </button>
            </div>
          </motion.div>

        </div>
      </div>

      {/* ── White content ───────────────────────────────────────────────── */}
      <div style={{ background: '#fff' }}>

        {/* Services */}
        <section id="services" className="max-w-6xl mx-auto px-6 py-20">
          <h2
            style={{ fontFamily: "'Bricolage Grotesque', sans-serif", fontSize: 'clamp(1.75rem, 4vw, 2.25rem)', fontWeight: 800, color: '#111', letterSpacing: '-0.02em', marginBottom: '0.75rem' }}
          >
            What I can automate for you
          </h2>
          <p style={{ color: '#4b5563', lineHeight: 1.65, maxWidth: '36rem', marginBottom: '3.5rem' }}>
            These are examples, not a fixed menu. Most projects are a mix of several, or something new. Where I have built something similar, I say so. Those results come from my full-time roles and open-source work.
          </p>
          {serviceGroups.map(group => (
            <div
              key={group.title}
              className="grid grid-cols-1 md:grid-cols-[11rem_minmax(0,1fr)] gap-x-10 gap-y-8"
              style={{ padding: '2.5rem 0', borderTop: '1px solid #e5e7eb' }}
            >
              <h3 style={{ fontFamily: "'Bricolage Grotesque', sans-serif", fontSize: '1.25rem', fontWeight: 700, color: '#92400e', lineHeight: 1.3 }}>
                {group.title}
              </h3>
              <ul className="grid grid-cols-1 lg:grid-cols-2 gap-x-10 gap-y-8 items-start">
                {group.items.map(item => (
                  <li key={item.title}>
                    <h4 style={{ fontFamily: "'Bricolage Grotesque', sans-serif", fontSize: '1.125rem', fontWeight: 700, color: '#111', marginBottom: '0.4rem' }}>
                      {item.title}
                    </h4>
                    <p style={{ color: '#4b5563', lineHeight: 1.65, maxWidth: '36rem' }}>{item.desc}</p>
                    {'built' in item && (
                      <p style={{ color: '#92400e', fontWeight: 500, fontSize: '0.9375rem', lineHeight: 1.6, maxWidth: '36rem', marginTop: '0.4rem' }}>{item.built}</p>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          ))}

          {/* Open invitation */}
          <div style={{ background: '#fef3c7', borderRadius: '1rem', padding: '2rem', marginTop: '1rem' }}>
            <h3 style={{ fontFamily: "'Bricolage Grotesque', sans-serif", fontSize: '1.5rem', fontWeight: 700, color: '#78350f', marginBottom: '0.6rem' }}>
              Your task isn't on this list?
            </h3>
            <p style={{ color: '#78350f', lineHeight: 1.65, maxWidth: '42rem', marginBottom: '1.25rem' }}>
              Ask anyway. Good signs are that it happens often, follows steps you can explain, or means copying information from one place to another. It can be a one-hour fix or a full system, in any industry.
            </p>
            <a
              href="mailto:jacobprashant20@gmail.com"
              className="inline-flex items-center gap-2"
              style={{ background: '#92400e', color: '#fff', fontWeight: 600, padding: '0.75rem 1.5rem', borderRadius: '9999px', fontSize: '0.9rem' }}
            >
              Tell me about your task <ArrowRight size={16} />
            </a>
          </div>
        </section>

        {/* How it works */}
        <section id="how" style={{ borderTop: '1px solid #f3f4f6' }}>
          <div className="max-w-6xl mx-auto px-6 py-20">
            <h2
              style={{ fontFamily: "'Bricolage Grotesque', sans-serif", fontSize: 'clamp(1.75rem, 4vw, 2.25rem)', fontWeight: 800, color: '#111', letterSpacing: '-0.02em', marginBottom: '3.5rem' }}
            >
              How it works
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
              {steps.map((s, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.08, duration: 0.5, ease }}
                >
                  <span style={{ fontFamily: "'Geist Mono', monospace", fontSize: '3rem', fontWeight: 700, color: '#fcd34d', lineHeight: 1, display: 'block' }}>{s.n}</span>
                  <h3 style={{ fontFamily: "'Bricolage Grotesque', sans-serif", fontSize: '0.95rem', fontWeight: 700, color: '#111', marginTop: '1.25rem', marginBottom: '0.5rem' }}>{s.title}</h3>
                  <p style={{ fontSize: '0.875rem', color: '#4b5563', lineHeight: 1.6 }}>{s.desc}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* About strip */}
        <section style={{ borderTop: '1px solid #f3f4f6' }}>
          <div className="max-w-6xl mx-auto px-6 py-16 flex flex-col md:flex-row gap-8 items-start">
            <div
              style={{ width: '3.5rem', height: '3.5rem', borderRadius: '9999px', display: 'grid', placeItems: 'center', flexShrink: 0, fontFamily: "'Geist Mono', monospace", fontWeight: 700, fontSize: '1rem', background: '#fef3c7', color: '#92400e' }}
            >
              PJ
            </div>
            <div>
              <h3 style={{ fontFamily: "'Bricolage Grotesque', sans-serif", fontSize: '1.25rem', fontWeight: 700, color: '#111', marginBottom: '0.6rem' }}>Prashant Jacob</h3>
              <p style={{ color: '#4b5563', lineHeight: 1.7, maxWidth: '40rem' }}>
                I'm an AI engineer based in India with 3 years of experience in automation, data and web apps. I studied AI and Machine Learning at NIT Warangal. I document what I build, so your team can run it without me.
              </p>
            </div>
          </div>
        </section>

        {/* Contact */}
        <section id="contact" style={{ borderTop: '1px solid #f3f4f6' }}>
          <div className="max-w-6xl mx-auto px-6 py-20">
            <h2
              style={{ fontFamily: "'Bricolage Grotesque', sans-serif", fontSize: 'clamp(1.75rem, 4vw, 2.25rem)', fontWeight: 800, color: '#111', letterSpacing: '-0.02em', marginBottom: '0.75rem' }}
            >
              Let's talk
            </h2>
            <p style={{ color: '#6b7280', marginBottom: '2.5rem', maxWidth: '32rem', lineHeight: 1.65 }}>
              Send me a few lines about the task and the tools you use. I'll tell you honestly whether it is worth automating.
            </p>
            <div className="flex flex-wrap gap-4">
              <a
                href="mailto:jacobprashant20@gmail.com"
                className="inline-flex items-center gap-2 transition-colors"
                style={{ background: '#92400e', color: '#fff', fontWeight: 600, padding: '0.75rem 1.5rem', borderRadius: '9999px', fontSize: '0.9rem' }}
                onMouseEnter={e => (e.currentTarget.style.background = '#78350f')}
                onMouseLeave={e => (e.currentTarget.style.background = '#92400e')}
              >
                <Mail size={16} /> Email me
              </a>
              <a
                href="https://linkedin.com/in/prashant--j"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 transition-colors"
                style={{ border: '1px solid #e5e7eb', color: '#374151', fontWeight: 500, padding: '0.75rem 1.5rem', borderRadius: '9999px', fontSize: '0.9rem' }}
                onMouseEnter={e => (e.currentTarget.style.borderColor = '#9ca3af')}
                onMouseLeave={e => (e.currentTarget.style.borderColor = '#e5e7eb')}
              >
                <Linkedin size={16} /> LinkedIn
              </a>
              <a
                href="https://github.com/pras-ops"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 transition-colors"
                style={{ border: '1px solid #e5e7eb', color: '#374151', fontWeight: 500, padding: '0.75rem 1.5rem', borderRadius: '9999px', fontSize: '0.9rem' }}
                onMouseEnter={e => (e.currentTarget.style.borderColor = '#9ca3af')}
                onMouseLeave={e => (e.currentTarget.style.borderColor = '#e5e7eb')}
              >
                <Github size={16} /> GitHub
              </a>
            </div>
          </div>
        </section>

        {/* Footer */}
        <footer style={{ borderTop: '1px solid #f3f4f6' }}>
          <div className="max-w-6xl mx-auto px-6 py-8 flex justify-between items-center">
            <span style={{ fontSize: '0.875rem', color: '#9ca3af' }}>© 2026 Prashant Jacob</span>
            <Link
              to="/"
              className="inline-flex items-center gap-1 transition-colors"
              style={{ fontSize: '0.875rem', color: '#6b7280' }}
              onMouseEnter={e => (e.currentTarget.style.color = '#111')}
              onMouseLeave={e => (e.currentTarget.style.color = '#6b7280')}
            >
              Technical portfolio <ArrowUpRight size={14} />
            </Link>
          </div>
        </footer>

      </div>
    </div>
  );
};

export default WorkWithMePage;
