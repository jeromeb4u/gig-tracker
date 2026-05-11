"use client";

import { useState } from "react";
import {
  Clock,
  Play,
  Pause,
  Square,
  CheckCircle,
  FileText,
  CreditCard,
  Users,
  Bell,
  Timer,
  Zap,
  TrendingUp,
  ChevronDown,
  Menu,
  X,
  ArrowRight,
  Star,
} from "lucide-react";

// ─── NavBar ───────────────────────────────────────────────────────────────
function NavBar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <nav className="sticky top-0 z-50 bg-surface border-b border-[#e2e8f0]">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <a href="#" className="flex items-center gap-2">
            <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
              <Clock className="w-4 h-4 text-white" strokeWidth={2} />
            </div>
            <span className="font-semibold text-lg text-text">GigTracker</span>
          </a>

          {/* Desktop Links */}
          <div className="hidden md:flex items-center gap-8">
            <a href="#features" className="text-muted hover:text-text text-sm font-medium transition-colors">
              Features
            </a>
            <a href="#how-it-works" className="text-muted hover:text-text text-sm font-medium transition-colors">
              How It Works
            </a>
            <a href="#pricing" className="text-muted hover:text-text text-sm font-medium transition-colors">
              Pricing
            </a>
          </div>

          {/* Desktop CTAs */}
          <div className="hidden md:flex items-center gap-3">
            <button className="px-4 py-2 text-sm font-medium text-text border border-[#e2e8f0] rounded-lg hover:bg-slate-50 transition-colors">
              Login
            </button>
            <button className="px-4 py-2 text-sm font-medium text-white bg-primary rounded-lg hover:opacity-90 transition-opacity">
              Start Free
            </button>
          </div>

          {/* Mobile Hamburger */}
          <button
            className="md:hidden p-2 text-text"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle menu"
          >
            {menuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>

        {/* Mobile Menu */}
        {menuOpen && (
          <div className="md:hidden border-t border-[#e2e8f0] py-4 flex flex-col gap-4">
            <a href="#features" className="text-muted hover:text-text text-sm font-medium" onClick={() => setMenuOpen(false)}>
              Features
            </a>
            <a href="#how-it-works" className="text-muted hover:text-text text-sm font-medium" onClick={() => setMenuOpen(false)}>
              How It Works
            </a>
            <a href="#pricing" className="text-muted hover:text-text text-sm font-medium" onClick={() => setMenuOpen(false)}>
              Pricing
            </a>
            <div className="flex flex-col gap-2 pt-2 border-t border-[#e2e8f0]">
              <button className="px-4 py-2 text-sm font-medium text-text border border-[#e2e8f0] rounded-lg hover:bg-slate-50 transition-colors w-full">
                Login
              </button>
              <button className="px-4 py-2 text-sm font-medium text-white bg-primary rounded-lg hover:opacity-90 transition-opacity w-full">
                Start Free
              </button>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}

// ─── Hero ────────────────────────────────────────────────────────────────
function Hero() {
  return (
    <section className="py-24 md:py-32">
      <div className="max-w-7xl mx-auto px-6 text-center">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-[#e2e8f0] bg-surface text-xs font-medium text-muted mb-8">
          <Zap className="w-3 h-3 text-primary" />
          Trusted by 2,400+ freelancers
        </div>
        <h1 className="text-4xl md:text-5xl lg:text-6xl font-semibold text-text leading-tight tracking-tight mb-6">
          The last timesheet app<br />you'll ever need
        </h1>
        <p className="text-lg md:text-xl text-muted max-w-2xl mx-auto mb-10 leading-relaxed">
          Track hours, generate professional invoices, and get paid — without touching a spreadsheet.
        </p>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <button className="px-8 py-3.5 text-sm font-semibold text-white bg-primary rounded-lg hover:opacity-90 transition-opacity flex items-center gap-2">
            Start Free — No credit card required
            <ArrowRight className="w-4 h-4" />
          </button>
          <a href="#how-it-works" className="px-8 py-3.5 text-sm font-semibold text-text border border-[#e2e8f0] rounded-lg hover:bg-slate-50 transition-colors">
            See How It Works
          </a>
        </div>
      </div>
    </section>
  );
}

// ─── Features ────────────────────────────────────────────────────────────
const features = [
  {
    icon: <Zap className="w-5 h-5 text-primary" strokeWidth={1.5} />,
    title: "One-click Timer",
    description: "Start and stop tracking instantly. No friction, no excuses.",
  },
  {
    icon: <TrendingUp className="w-5 h-5 text-primary" strokeWidth={1.5} />,
    title: "Project Tracking",
    description: "Organize every hour by client and project. Know where your time goes.",
  },
  {
    icon: <FileText className="w-5 h-5 text-primary" strokeWidth={1.5} />,
    title: "Invoice Generator",
    description: "Turn time entries into polished, professional PDF invoices in seconds.",
  },
  {
    icon: <CreditCard className="w-5 h-5 text-primary" strokeWidth={1.5} />,
    title: "Expense Logging",
    description: "Track non-hourly costs too. Capture every dollar you spend on a project.",
  },
  {
    icon: <Users className="w-5 h-5 text-primary" strokeWidth={1.5} />,
    title: "Client Management",
    description: "Keep client details, rates, and contact info in one organized place.",
  },
  {
    icon: <Bell className="w-5 h-5 text-primary" strokeWidth={1.5} />,
    title: "Payment Reminders",
    description: "Auto-chase overdue invoices so you don't have to ask twice.",
  },
];

function Features() {
  return (
    <section id="features" className="py-20 md:py-24 bg-background">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-semibold text-text tracking-tight mb-4">
            Everything you need to run your freelance business
          </h2>
          <p className="text-muted text-lg max-w-xl mx-auto">
            From first click to final payment — all in one place.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((f) => (
            <div
              key={f.title}
              className="bg-surface border border-[#e2e8f0] rounded-xl p-6 hover:shadow-md hover:border-slate-300 transition-all duration-200"
            >
              <div className="w-10 h-10 bg-indigo-50 rounded-lg flex items-center justify-center mb-4">
                {f.icon}
              </div>
              <h3 className="font-semibold text-text mb-2">{f.title}</h3>
              <p className="text-sm text-muted leading-relaxed">{f.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ─── How It Works ────────────────────────────────────────────────────────
const steps = [
  {
    number: "01",
    title: "Track",
    description: "Click start. Work. Click stop. Done. GigTracker runs in the background so you can focus.",
  },
  {
    number: "02",
    title: "Generate",
    description: "Turn your logged hours into a professional invoice with one click. Customize rates, taxes, and notes.",
  },
  {
    number: "03",
    title: "Send",
    description: "Email the invoice directly to your client. Track when they open it. Get paid faster.",
  },
];

function HowItWorks() {
  return (
    <section id="how-it-works" className="py-20 md:py-24 bg-surface border-y border-[#e2e8f0]">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-semibold text-text tracking-tight mb-4">
            Three steps. Zero spreadsheets.
          </h2>
          <p className="text-muted text-lg max-w-xl mx-auto">
            It's that simple. No training, no onboarding, no fluff.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {steps.map((s, i) => (
            <div key={s.number} className="relative">
              {i < steps.length - 1 && (
                <div className="hidden md:block absolute top-8 left-full w-full h-px bg-[#e2e8f0] -translate-x-6" />
              )}
              <div className="flex items-start gap-4">
                <div className="flex-shrink-0 w-12 h-12 bg-indigo-50 rounded-full flex items-center justify-center">
                  <span className="text-sm font-bold text-primary">{s.number}</span>
                </div>
                <div>
                  <h3 className="font-semibold text-text text-lg mb-2">{s.title}</h3>
                  <p className="text-sm text-muted leading-relaxed">{s.description}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ─── Time Tracker Preview ────────────────────────────────────────────────
function TimeTrackerPreview() {
  const [running, setRunning] = useState(true);

  const entries = [
    { project: "Brand Redesign — Homepage", duration: "4h 12m", date: "Today" },
    { project: "Brand Redesign — Icons", duration: "1h 45m", date: "Today" },
    { project: "Client Meeting", duration: "0h 30m", date: "Yesterday" },
  ];

  return (
    <section className="py-20 md:py-24 bg-background">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-semibold text-text tracking-tight mb-4">
            Looks like the real thing too
          </h2>
          <p className="text-muted text-lg max-w-xl mx-auto">
            A clean, focused interface built for how freelancers actually work.
          </p>
        </div>

        <div className="max-w-lg mx-auto">
          <div className="bg-surface border border-[#e2e8f0] rounded-2xl shadow-xl overflow-hidden">
            {/* App Header */}
            <div className="px-6 py-4 border-b border-[#e2e8f0] flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-[#16a34a]" />
                <span className="text-xs font-medium text-[#16a34a]">Timer running</span>
              </div>
              <span className="text-xs text-muted">02:34:18</span>
            </div>

            {/* Timer Body */}
            <div className="p-6">
              {/* Project selector */}
              <div className="mb-6">
                <div className="flex items-center justify-between px-4 py-3 bg-background border border-[#e2e8f0] rounded-lg">
                  <div className="flex items-center gap-3">
                    <div className="w-3 h-3 rounded-sm bg-primary" />
                    <span className="text-sm font-medium text-text">Brand Redesign</span>
                  </div>
                  <ChevronDown className="w-4 h-4 text-muted" />
                </div>
              </div>

              {/* Big Timer Display */}
              <div className="text-center mb-6">
                <div className="text-5xl font-mono font-semibold text-text tracking-tight mb-2">
                  02:34:18
                </div>
                <div className="flex items-center justify-center gap-2">
                  {running ? (
                    <span className="flex items-center gap-1.5 text-xs text-[#16a34a] font-medium">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#16a34a] animate-pulse" />
                      Running
                    </span>
                  ) : (
                    <span className="flex items-center gap-1.5 text-xs text-muted font-medium">
                      <Pause className="w-3 h-3" />
                      Paused
                    </span>
                  )}
                </div>
              </div>

              {/* Controls */}
              <div className="flex items-center justify-center gap-3 mb-8">
                <button
                  onClick={() => setRunning(!running)}
                  className="w-10 h-10 rounded-full bg-indigo-50 flex items-center justify-center text-primary hover:bg-indigo-100 transition-colors"
                >
                  {running ? <Pause className="w-4 h-4" strokeWidth={1.5} /> : <Play className="w-4 h-4" strokeWidth={1.5} />}
                </button>
                <button className="w-10 h-10 rounded-full bg-red-50 flex items-center justify-center text-[#dc2626] hover:bg-red-100 transition-colors">
                  <Square className="w-4 h-4" strokeWidth={1.5} />
                </button>
              </div>

              {/* Recent Entries */}
              <div>
                <h4 className="text-xs font-semibold text-muted uppercase tracking-wider mb-3">Recent entries</h4>
                <div className="space-y-2">
                  {entries.map((e) => (
                    <div key={e.project} className="flex items-center justify-between py-2 border-b border-[#f1f5f9] last:border-0">
                      <div>
                        <p className="text-sm text-text">{e.project}</p>
                        <p className="text-xs text-muted">{e.date}</p>
                      </div>
                      <span className="text-sm font-medium text-text">{e.duration}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

// ─── Testimonials ────────────────────────────────────────────────────────
const testimonials = [
  {
    quote:
      "I used to lose track of billable hours in Google Sheets. GigTracker changed that. My revenue is up 30% since I started using it.",
    name: "Maya Chen",
    role: "UX Designer",
    initials: "MC",
    color: "bg-violet-100 text-violet-700",
  },
  {
    quote:
      "Invoicing used to be the worst part of freelancing. Now it takes 2 minutes. I genuinely look forward to getting paid.",
    name: "James Okafor",
    role: "Web Developer",
    initials: "JO",
    color: "bg-blue-100 text-blue-700",
  },
  {
    quote:
      "The payment reminders alone saved me \u00a3800 in overdue invoices last quarter. It pays for itself every month.",
    name: "Priya Sharma",
    role: "Copywriter",
    initials: "PS",
    color: "bg-emerald-100 text-emerald-700",
  },
];

function Testimonials() {
  return (
    <section className="py-20 md:py-24 bg-surface border-y border-[#e2e8f0]">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <div className="flex items-center justify-center gap-1 mb-4">
            {[...Array(5)].map((_, i) => (
              <Star key={i} className="w-4 h-4 fill-amber-400 text-amber-400" strokeWidth={0} />
            ))}
          </div>
          <h2 className="text-3xl md:text-4xl font-semibold text-text tracking-tight mb-4">
            Freelancers actually love it
          </h2>
          <p className="text-muted text-lg max-w-xl mx-auto">
            Don't take our word for it. Here's what real users say.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {testimonials.map((t) => (
            <div
              key={t.name}
              className="bg-background border border-[#e2e8f0] rounded-xl p-6"
            >
              <p className="text-text leading-relaxed mb-6 italic">"{t.quote}"</p>
              <div className="flex items-center gap-3">
                <div className={`w-9 h-9 rounded-full flex items-center justify-center text-sm font-bold ${t.color}`}>
                  {t.initials}
                </div>
                <div>
                  <p className="text-sm font-semibold text-text">{t.name}</p>
                  <p className="text-xs text-muted">{t.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ─── Pricing ─────────────────────────────────────────────────────────────
const plans = [
  {
    name: "Free",
    price: "$0",
    period: "/mo",
    description: "Perfect for trying things out.",
    features: ["1 project", "10 invoices/mo", "Basic time tracking", "Email support"],
    cta: "Start Free",
    highlighted: false,
  },
  {
    name: "Starter",
    price: "$12",
    period: "/mo",
    description: "For freelancers getting serious.",
    features: ["5 projects", "Unlimited invoices", "Project tracking", "Client management", "Priority support"],
    cta: "Start Free Trial",
    highlighted: true,
    badge: "Most Popular",
  },
  {
    name: "Growth",
    price: "$29",
    period: "/mo",
    description: "For growing agencies and studios.",
    features: [
      "Unlimited projects",
      "Unlimited invoices",
      "Expense tracking",
      "API access",
      "Custom invoice templates",
      "Dedicated support",
    ],
    cta: "Start Free Trial",
    highlighted: false,
  },
];

function Pricing() {
  return (
    <section id="pricing" className="py-20 md:py-24 bg-background">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-semibold text-text tracking-tight mb-4">
            Simple, honest pricing
          </h2>
          <p className="text-muted text-lg max-w-xl mx-auto">
            No surprise fees. No per-seat charges. Just tools that help you earn more.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto">
          {plans.map((p) => (
            <div
              key={p.name}
              className={`rounded-xl p-8 flex flex-col ${
                p.highlighted
                  ? "bg-surface border-2 border-primary shadow-lg relative"
                  : "bg-surface border border-[#e2e8f0]"
              }`}
            >
              {p.badge && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                  <span className="px-3 py-1 text-xs font-semibold text-white bg-primary rounded-full">
                    {p.badge}
                  </span>
                </div>
              )}
              <div className="mb-6">
                <h3 className="font-semibold text-text text-lg mb-1">{p.name}</h3>
                <div className="flex items-end gap-1 mb-2">
                  <span className="text-4xl font-bold text-text">{p.price}</span>
                  <span className="text-muted text-sm mb-1">{p.period}</span>
                </div>
                <p className="text-sm text-muted">{p.description}</p>
              </div>
              <ul className="space-y-3 mb-8 flex-1">
                {p.features.map((f) => (
                  <li key={f} className="flex items-start gap-2.5">
                    <CheckCircle className="w-4 h-4 text-[#16a34a] flex-shrink-0 mt-0.5" strokeWidth={1.5} />
                    <span className="text-sm text-text">{f}</span>
                  </li>
                ))}
              </ul>
              <button
                className={`w-full py-3 rounded-lg text-sm font-semibold transition-opacity ${
                  p.highlighted
                    ? "bg-primary text-white hover:opacity-90"
                    : "bg-background border border-[#e2e8f0] text-text hover:bg-slate-50"
                }`}
              >
                {p.cta}
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ─── CTA ─────────────────────────────────────────────────────────────────
function CTASection() {
  return (
    <section className="py-20 md:py-24 bg-primary">
      <div className="max-w-7xl mx-auto px-6 text-center">
        <h2 className="text-3xl md:text-4xl font-semibold text-white tracking-tight mb-4">
          Ready to stop doing your timesheets in Excel?
        </h2>
        <p className="text-indigo-200 text-lg max-w-xl mx-auto mb-10">
          Join 2,400+ freelancers who finally got their time back. No credit card required.
        </p>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <button className="px-8 py-3.5 text-sm font-semibold text-primary bg-white rounded-lg hover:bg-indigo-50 transition-colors flex items-center gap-2">
            Start Free — No credit card required
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </section>
  );
}

// ─── Footer ──────────────────────────────────────────────────────────────
function Footer() {
  const columns = [
    {
      title: "Product",
      links: ["Features", "How It Works", "Pricing", "Changelog"],
    },
    {
      title: "Company",
      links: ["About", "Blog", "Careers", "Press"],
    },
    {
      title: "Resources",
      links: ["Help Center", "Community", "Templates", "API Docs"],
    },
    {
      title: "Legal",
      links: ["Privacy Policy", "Terms of Service", "Cookie Policy"],
    },
  ];

  return (
    <footer className="bg-surface border-t border-[#e2e8f0] py-16">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-2 md:grid-cols-5 gap-8 mb-12">
          {/* Logo + tagline */}
          <div className="col-span-2 md:col-span-1">
            <div className="flex items-center gap-2 mb-3">
              <div className="w-7 h-7 bg-primary rounded-lg flex items-center justify-center">
                <Clock className="w-3.5 h-3.5 text-white" strokeWidth={2} />
              </div>
              <span className="font-semibold text-text">GigTracker</span>
            </div>
            <p className="text-xs text-muted leading-relaxed">
              Made for freelancers everywhere.
            </p>
          </div>
          {columns.map((col) => (
            <div key={col.title}>
              <h4 className="text-xs font-semibold text-text uppercase tracking-wider mb-3">
                {col.title}
              </h4>
              <ul className="space-y-2">
                {col.links.map((link) => (
                  <li key={link}>
                    <a href="#" className="text-sm text-muted hover:text-text transition-colors">
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="pt-8 border-t border-[#e2e8f0] flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-xs text-muted">
            &copy; {new Date().getFullYear()} GigTracker. All rights reserved.
          </p>
          <p className="text-xs text-muted">Made for freelancers everywhere</p>
        </div>
      </div>
    </footer>
  );
}

// ─── Page ─────────────────────────────────────────────────────────────────
export default function HomePage() {
  return (
    <div className="min-h-screen bg-background">
      <NavBar />
      <main>
        <Hero />
        <Features />
        <HowItWorks />
        <TimeTrackerPreview />
        <Testimonials />
        <Pricing />
        <CTASection />
      </main>
      <Footer />
    </div>
  );
}