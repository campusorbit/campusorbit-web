'use client'

import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { Navbar } from '@/components/navbar'
import { Footer } from '@/components/footer'
import {
  BarChart3,
  BookOpen,
  Users,
  TrendingUp,
  GraduationCap,
  Lock,
  Gauge,
  Zap,
  ArrowRight,
  CheckCircle2,
  Shield,
  Globe,
  Sparkles,
  Star,
  Building2,
  School,
  Quote,
} from 'lucide-react'

/* ── Marquee logos (placeholder institutions) ── */
const trustedLogos = [
  'Delhi Public School',
  'Ryan International',
  'Amity University',
  'BITS Pilani',
  'Manipal Academy',
  'DAV Schools',
  'Kendriya Vidyalaya',
  'Narayana Group',
  'Podar International',
  'Vibgyor High',
  'Shiv Nadar School',
  'Presidency University',
]

/* ── Feature cards ── */
const features = [
  {
    icon: BarChart3,
    title: 'Financial Hub',
    desc: 'Complete fee management with multiple payment gateways, e-wallet, and real-time reconciliation.',
    gradient: 'from-blue-500 to-cyan-500',
    bg: 'bg-blue-50',
  },
  {
    icon: TrendingUp,
    title: 'Smart Operations',
    desc: 'GPS transport tracking, biometric attendance, and automated timetable management.',
    gradient: 'from-emerald-500 to-teal-500',
    bg: 'bg-emerald-50',
  },
  {
    icon: Gauge,
    title: 'Inventory & Assets',
    desc: 'Track inventory, manage vendors, handle purchase orders, and monitor asset lifecycle.',
    gradient: 'from-orange-500 to-amber-500',
    bg: 'bg-orange-50',
  },
  {
    icon: BookOpen,
    title: 'AI-Powered LMS',
    desc: 'Course builder, AI exam evaluation, question banks, and tailored ChatGPT for educators.',
    gradient: 'from-violet-500 to-purple-500',
    bg: 'bg-violet-50',
  },
  {
    icon: Users,
    title: 'Admission CRM',
    desc: 'Lead pipeline, QR inquiry tracking, automated engagement, and multi-channel management.',
    gradient: 'from-rose-500 to-pink-500',
    bg: 'bg-rose-50',
  },
  {
    icon: Globe,
    title: 'Multi-Campus',
    desc: 'Manage multiple branches from a single dashboard with centralized reporting and controls.',
    gradient: 'from-indigo-500 to-blue-600',
    bg: 'bg-indigo-50',
  },
]

/* ── Stats ── */
const stats = [
  { value: '1,000+', label: 'Institutions', icon: Building2 },
  { value: '500K+', label: 'Students', icon: GraduationCap },
  { value: '99.8%', label: 'Uptime', icon: Zap },
  { value: '50+', label: 'Modules', icon: Sparkles },
]

/* ── Testimonials ── */
const testimonials = [
  {
    name: 'Dr. Priya Sharma',
    role: 'Principal, Delhi Public School',
    quote: 'CampusOrbit transformed our entire administrative workflow. Fee collection efficiency improved by 40% in the first semester.',
    rating: 5,
  },
  {
    name: 'Rajesh Kumar',
    role: 'Director, Narayana Group of Schools',
    quote: 'The multi-campus management is a game-changer. We now manage 15 branches from a single dashboard with real-time insights.',
    rating: 5,
  },
  {
    name: 'Anita Desai',
    role: 'Academic Head, Ryan International',
    quote: 'The AI-powered exam evaluation saved our teachers hundreds of hours. Student engagement has never been higher.',
    rating: 5,
  },
]

/* ── Module deep-dive data ── */
const modules = [
  {
    title: 'Operational ERP',
    subtitle: 'The Nervous System of Your Institution',
    desc: 'Manage finances, operations, HR, and inventory in one unified platform. Built to handle the complexity of modern educational institutions.',
    icon: BarChart3,
    gradient: 'from-blue-600 to-indigo-600',
    features: [
      'Real-time fee collection & tracking',
      'Multiple payment gateway integration',
      'Biometric attendance system',
      'GPS-based transport tracking',
      'Student E-wallet & eNACH support',
      'Automated payroll & HR management',
    ],
    placeholder: 'Dashboard showing financial overview, fee collection charts, and real-time attendance metrics',
  },
  {
    title: 'Advanced LMS',
    subtitle: 'Learning Hub Powered by AI',
    desc: 'Create engaging courses, automate grading with AI, and deliver a personalized learning experience to every student.',
    icon: BookOpen,
    gradient: 'from-violet-600 to-purple-600',
    features: [
      'AI-powered exam evaluation',
      'Tailored ChatGPT for educators',
      'Topic-based question banks',
      'Automated report card generation',
      'Smart timetable with substitution',
      'Online & offline assessment tools',
    ],
    placeholder: 'Learning dashboard with course progress, AI grading interface, and student performance charts',
  },
  {
    title: 'Admission CRM',
    subtitle: 'Your Growth Engine for Enrollments',
    desc: 'Convert inquiries to enrollments with automation. Track every lead from discovery to admission with a complete pipeline view.',
    icon: Users,
    gradient: 'from-rose-600 to-pink-600',
    features: [
      'QR-based inquiry tracking',
      'Lead pipeline management',
      'Automated engagement workflows',
      'Social media integration',
      'Multi-channel inquiry handling',
      'Conversion analytics & reports',
    ],
    placeholder: 'CRM pipeline view with lead stages, conversion funnels, and engagement metrics',
  },
]

/* ── Roles ── */
const roles = [
  {
    role: 'Administrators',
    icon: Shield,
    gradient: 'from-blue-600 to-indigo-600',
    features: [
      'Complete institution control panel',
      'Financial analytics & reports',
      'Staff & HR management',
      'Multi-campus oversight',
    ],
  },
  {
    role: 'Educators',
    icon: BookOpen,
    gradient: 'from-violet-600 to-purple-600',
    features: [
      'Course & curriculum management',
      'AI-assisted grading tools',
      'Attendance automation',
      'Timetable & substitution',
    ],
  },
  {
    role: 'Students & Parents',
    icon: GraduationCap,
    gradient: 'from-emerald-600 to-teal-600',
    features: [
      'Assignment & grade tracking',
      'Fee status & payments',
      'Campus announcements',
      'Transport live tracking',
    ],
  },
]

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-white">
      <Navbar />

      {/* ═══════════════ HERO ═══════════════ */}
      <section className="relative overflow-hidden">
        {/* Background gradient */}
        <div className="absolute inset-0 bg-gradient-to-br from-blue-600 via-indigo-600 to-violet-700" />
        <div
          className="absolute inset-0 opacity-20"
          style={{
            backgroundImage:
              'radial-gradient(circle at 20% 50%, rgba(255,255,255,0.2) 0%, transparent 50%), radial-gradient(circle at 80% 30%, rgba(255,255,255,0.15) 0%, transparent 50%)',
          }}
        />
        {/* Grid pattern overlay */}
        <div
          className="absolute inset-0 opacity-[0.04]"
          style={{
            backgroundImage:
              'linear-gradient(rgba(255,255,255,1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,1) 1px, transparent 1px)',
            backgroundSize: '60px 60px',
          }}
        />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 lg:py-32">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Left content */}
            <div className="text-white animate-fade-in-up">
              <div className="inline-flex items-center gap-2 bg-white/15 backdrop-blur-sm rounded-full px-4 py-1.5 text-sm font-medium mb-8 border border-white/20">
                <Sparkles className="h-4 w-4" />
                #1 Education Management Platform in India
              </div>

              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight mb-6 leading-[1.1]">
                The Complete
                <span className="block text-transparent bg-clip-text bg-gradient-to-r from-yellow-300 to-amber-300">
                  Education Platform
                </span>
              </h1>

              <p className="text-lg text-blue-100 mb-10 max-w-lg leading-relaxed">
                One integrated ecosystem combining ERP, LMS, and CRM. Manage operations,
                engage learners, and grow admissions — all from a single platform.
              </p>

              <div className="flex flex-wrap gap-4">
                <Link href="/demo">
                  <Button
                    size="lg"
                    className="bg-white text-blue-700 hover:bg-blue-50 shadow-xl gap-2 font-bold text-base px-8"
                  >
                    Request Demo
                    <ArrowRight className="h-4 w-4" />
                  </Button>
                </Link>
                <Link href="/pricing">
                  <Button
                    size="lg"
                    variant="outline"
                    className="text-white border-white/40 hover:bg-white/10 hover:text-white gap-2 text-base px-8"
                  >
                    View Pricing
                  </Button>
                </Link>
              </div>

              {/* Trust indicator */}
              <div className="mt-10 flex items-center gap-3 text-sm text-blue-200">
                <div className="flex -space-x-2">
                  {[...Array(4)].map((_, i) => (
                    <div
                      key={i}
                      className="h-8 w-8 rounded-full bg-white/20 border-2 border-blue-500 flex items-center justify-center text-xs font-bold"
                    >
                      {['P', 'R', 'S', 'A'][i]}
                    </div>
                  ))}
                </div>
                <span>Trusted by <strong className="text-white">1,000+</strong> institutions</span>
              </div>
            </div>

            {/* Right illustration placeholder */}
            <div className="hidden lg:block animate-fade-in-up animation-delay-300">
              <div className="relative">
                {/* Floating decorative blobs */}
                <div className="absolute -top-6 -right-6 h-72 w-72 bg-white/10 rounded-full blur-3xl" />
                <div className="absolute -bottom-6 -left-6 h-48 w-48 bg-yellow-300/10 rounded-full blur-3xl" />

                {/* Placeholder card */}
                <div className="relative bg-white/10 backdrop-blur-md border border-white/20 rounded-3xl p-8 animate-float">
                  <div className="bg-white/10 rounded-2xl p-6 mb-4">
                    <div className="flex items-center gap-3 mb-4">
                      <div className="h-3 w-3 rounded-full bg-red-400" />
                      <div className="h-3 w-3 rounded-full bg-yellow-400" />
                      <div className="h-3 w-3 rounded-full bg-green-400" />
                    </div>
                    <div className="space-y-3">
                      <div className="h-4 bg-white/20 rounded w-3/4" />
                      <div className="h-4 bg-white/20 rounded w-1/2" />
                      <div className="grid grid-cols-3 gap-3 mt-4">
                        <div className="h-20 bg-white/15 rounded-lg" />
                        <div className="h-20 bg-white/15 rounded-lg" />
                        <div className="h-20 bg-white/15 rounded-lg" />
                      </div>
                      <div className="h-32 bg-white/10 rounded-lg mt-2" />
                    </div>
                  </div>
                  <p className="text-sm text-center text-white/60 italic">
                    [Illustration: Interactive dashboard showing real-time analytics, student metrics, and financial overview]
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Wave divider */}
        <div className="absolute bottom-0 left-0 right-0">
          <svg viewBox="0 0 1440 60" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full">
            <path d="M0 60V30C240 5 480 0 720 15C960 30 1200 50 1440 30V60H0Z" fill="white" />
          </svg>
        </div>
      </section>

      {/* ═══════════════ TRUSTED BY MARQUEE ═══════════════ */}
      <section className="py-12 border-b border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-center text-sm font-medium text-muted-foreground mb-8 uppercase tracking-widest">
            Trusted by Leading Institutions Across India
          </p>
          <div className="relative overflow-hidden">
            {/* Fade edges */}
            <div className="absolute left-0 top-0 bottom-0 w-24 bg-gradient-to-r from-white to-transparent z-10" />
            <div className="absolute right-0 top-0 bottom-0 w-24 bg-gradient-to-l from-white to-transparent z-10" />

            <div className="flex animate-marquee whitespace-nowrap">
              {[...trustedLogos, ...trustedLogos].map((name, idx) => (
                <div
                  key={idx}
                  className="flex-shrink-0 mx-6 flex items-center gap-3 px-6 py-3 bg-slate-50 rounded-xl border border-slate-100"
                >
                  <School className="h-5 w-5 text-blue-500 flex-shrink-0" />
                  <span className="text-sm font-medium text-slate-600 whitespace-nowrap">{name}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ═══════════════ STATS STRIP ═══════════════ */}
      <section className="py-16 bg-gradient-to-b from-white to-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
            {stats.map((stat, idx) => (
              <div
                key={idx}
                className="group relative bg-white rounded-2xl border border-slate-200 p-6 text-center hover:shadow-lg hover:border-blue-200 transition-all duration-300 animate-fade-in-up"
                style={{ animationDelay: `${idx * 100}ms` }}
              >
                <div className="inline-flex h-12 w-12 rounded-xl bg-blue-50 items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                  <stat.icon className="h-6 w-6 text-blue-600" />
                </div>
                <div className="text-3xl sm:text-4xl font-extrabold text-foreground mb-1">
                  {stat.value}
                </div>
                <div className="text-sm text-muted-foreground font-medium">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════════ FEATURE GRID ═══════════════ */}
      <section className="py-20 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-2 bg-blue-50 text-blue-700 rounded-full px-4 py-1.5 text-sm font-medium mb-4">
              <Sparkles className="h-4 w-4" />
              Complete Module Suite
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold mb-4">
              Everything You Need, <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-indigo-600">All in One Place</span>
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto text-lg">
              Six powerful modules that work together seamlessly to create the ultimate education management ecosystem.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map((feature, idx) => (
              <div
                key={idx}
                className="group relative bg-white rounded-2xl border border-slate-200 p-7 hover:shadow-xl hover:border-transparent transition-all duration-300 animate-fade-in-up overflow-hidden"
                style={{ animationDelay: `${idx * 100}ms` }}
              >
                {/* Hover gradient border effect */}
                <div className={`absolute inset-0 bg-gradient-to-br ${feature.gradient} opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-2xl`} />
                <div className="absolute inset-[2px] bg-white rounded-[14px]" />

                <div className="relative">
                  <div className={`inline-flex h-12 w-12 rounded-xl ${feature.bg} items-center justify-center mb-5 group-hover:scale-110 transition-transform duration-300`}>
                    <feature.icon className="h-6 w-6 text-slate-700" />
                  </div>
                  <h3 className="font-bold text-lg mb-2">{feature.title}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">{feature.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════════ MODULE DEEP-DIVE ═══════════════ */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-extrabold mb-4">Deep Dive Into Our Modules</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto text-lg">
              Each module is purpose-built for education, designed to solve real challenges that institutions face every day.
            </p>
          </div>

          <div className="space-y-24">
            {modules.map((mod, idx) => {
              const Icon = mod.icon
              const isReversed = idx % 2 === 1

              return (
                <div
                  key={idx}
                  className={`grid lg:grid-cols-2 gap-12 items-center ${isReversed ? '' : ''}`}
                >
                  {/* Content */}
                  <div className={`${isReversed ? 'lg:order-2' : ''}`}>
                    <div className={`inline-flex h-12 w-12 rounded-xl bg-gradient-to-br ${mod.gradient} items-center justify-center mb-5 shadow-lg`}>
                      <Icon className="h-6 w-6 text-white" />
                    </div>
                    <h3 className="text-2xl sm:text-3xl font-extrabold mb-2">{mod.title}</h3>
                    <p className={`text-sm font-semibold mb-3 bg-gradient-to-r ${mod.gradient} text-transparent bg-clip-text`}>
                      {mod.subtitle}
                    </p>
                    <p className="text-muted-foreground mb-8 leading-relaxed">{mod.desc}</p>

                    <ul className="space-y-3 mb-8">
                      {mod.features.map((f, fidx) => (
                        <li key={fidx} className="flex items-center gap-3">
                          <CheckCircle2 className="h-5 w-5 text-emerald-500 flex-shrink-0" />
                          <span className="text-sm">{f}</span>
                        </li>
                      ))}
                    </ul>

                    <Link href="/demo">
                      <Button className={`bg-gradient-to-r ${mod.gradient} text-white border-0 shadow-md hover:opacity-90 gap-2`}>
                        Explore Module
                        <ArrowRight className="h-4 w-4" />
                      </Button>
                    </Link>
                  </div>

                  {/* Illustration placeholder */}
                  <div className={`${isReversed ? 'lg:order-1' : ''}`}>
                    <div className="relative group">
                      <div className={`absolute inset-0 bg-gradient-to-br ${mod.gradient} opacity-10 rounded-3xl blur-xl group-hover:opacity-20 transition-opacity`} />
                      <div className="relative bg-white rounded-3xl border border-slate-200 shadow-sm p-8 hover:shadow-xl transition-shadow duration-300">
                        <div className="aspect-[4/3] bg-slate-50 rounded-2xl flex items-center justify-center border border-dashed border-slate-200">
                          <div className="text-center p-6">
                            <Icon className="h-16 w-16 text-slate-300 mx-auto mb-4" />
                            <p className="text-sm text-slate-400 max-w-xs leading-relaxed italic">
                              [Placeholder: {mod.placeholder}]
                            </p>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* ═══════════════ TESTIMONIALS ═══════════════ */}
      <section className="py-20 bg-gradient-to-b from-slate-50 to-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-2 bg-amber-50 text-amber-700 rounded-full px-4 py-1.5 text-sm font-medium mb-4">
              <Star className="h-4 w-4" />
              What Our Clients Say
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold mb-4">
              Loved by <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-indigo-600">Educators</span> Everywhere
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {testimonials.map((t, idx) => (
              <div
                key={idx}
                className="group bg-white rounded-2xl border border-slate-200 p-8 hover:shadow-xl hover:border-blue-200 transition-all duration-300 animate-fade-in-up"
                style={{ animationDelay: `${idx * 150}ms` }}
              >
                <Quote className="h-8 w-8 text-blue-100 mb-4" />

                <div className="flex gap-1 mb-4">
                  {[...Array(t.rating)].map((_, i) => (
                    <Star key={i} className="h-4 w-4 fill-amber-400 text-amber-400" />
                  ))}
                </div>

                <p className="text-sm text-muted-foreground leading-relaxed mb-6">
                  &ldquo;{t.quote}&rdquo;
                </p>

                <div className="flex items-center gap-3">
                  <div className="h-10 w-10 rounded-full bg-gradient-to-br from-blue-500 to-indigo-500 flex items-center justify-center text-white font-bold text-sm">
                    {t.name.split(' ').map((n) => n[0]).join('')}
                  </div>
                  <div>
                    <div className="font-semibold text-sm">{t.name}</div>
                    <div className="text-xs text-muted-foreground">{t.role}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════════ ROLE-BASED ACCESS ═══════════════ */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-extrabold mb-4">Built for Every User</h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              Tailored experiences for every stakeholder — from top management to parents.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {roles.map((item, idx) => {
              const RoleIcon = item.icon
              return (
                <div
                  key={idx}
                  className="group relative bg-white rounded-2xl border border-slate-200 p-8 hover:shadow-xl transition-all duration-300 overflow-hidden"
                >
                  {/* Top gradient accent */}
                  <div className={`absolute top-0 left-0 right-0 h-1 bg-gradient-to-r ${item.gradient}`} />

                  <div className={`inline-flex h-14 w-14 rounded-2xl bg-gradient-to-br ${item.gradient} items-center justify-center mb-6 shadow-lg group-hover:scale-110 transition-transform`}>
                    <RoleIcon className="h-7 w-7 text-white" />
                  </div>

                  <h3 className="text-xl font-bold mb-4">{item.role}</h3>

                  <ul className="space-y-3">
                    {item.features.map((f, fidx) => (
                      <li key={fidx} className="flex items-center gap-2.5 text-sm text-muted-foreground">
                        <CheckCircle2 className="h-4 w-4 text-emerald-500 flex-shrink-0" />
                        <span>{f}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* ═══════════════ SECURITY ═══════════════ */}
      <section className="py-20 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="relative bg-white rounded-3xl border border-slate-200 shadow-sm overflow-hidden">
            {/* Subtle gradient accent */}
            <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-blue-600 via-indigo-600 to-violet-600" />

            <div className="p-8 sm:p-12 lg:p-16">
              <div className="grid lg:grid-cols-2 gap-12 items-center">
                <div>
                  <div className="inline-flex h-12 w-12 rounded-xl bg-blue-50 items-center justify-center mb-6">
                    <Lock className="h-6 w-6 text-blue-600" />
                  </div>
                  <h2 className="text-3xl font-extrabold mb-4">Enterprise-Grade Security</h2>
                  <p className="text-muted-foreground mb-8 leading-relaxed">
                    Your data is protected with bank-level encryption, regular audits, and full GDPR compliance.
                    We take security seriously so you can focus on education.
                  </p>
                  <Link href="/about">
                    <Button variant="outline" className="gap-2">
                      Learn More <ArrowRight className="h-4 w-4" />
                    </Button>
                  </Link>
                </div>

                <div className="grid sm:grid-cols-2 gap-6">
                  {[
                    { icon: Shield, title: 'Data Protection', desc: 'End-to-end encryption for all sensitive data' },
                    { icon: Lock, title: 'Role-Based Access', desc: 'Granular permissions for every user level' },
                    { icon: CheckCircle2, title: 'Regular Audits', desc: 'Continuous security monitoring & updates' },
                    { icon: Globe, title: 'GDPR Compliant', desc: 'Full compliance with global data regulations' },
                  ].map((item, idx) => (
                    <div key={idx} className="p-5 rounded-2xl bg-slate-50 hover:bg-blue-50/50 transition-colors">
                      <item.icon className="h-5 w-5 text-blue-600 mb-3" />
                      <h4 className="font-semibold text-sm mb-1">{item.title}</h4>
                      <p className="text-xs text-muted-foreground leading-relaxed">{item.desc}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ═══════════════ CTA BANNER ═══════════════ */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="relative rounded-3xl overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-br from-blue-600 via-indigo-600 to-violet-700" />
            <div
              className="absolute inset-0 opacity-20"
              style={{
                backgroundImage:
                  'radial-gradient(circle at 30% 40%, rgba(255,255,255,0.2) 0%, transparent 50%)',
              }}
            />
            <div
              className="absolute inset-0 opacity-[0.04]"
              style={{
                backgroundImage:
                  'linear-gradient(rgba(255,255,255,1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,1) 1px, transparent 1px)',
                backgroundSize: '40px 40px',
              }}
            />

            <div className="relative p-10 sm:p-16 text-center text-white">
              <h2 className="text-3xl sm:text-4xl font-extrabold mb-4">
                Ready to Transform Your Institution?
              </h2>
              <p className="text-blue-100 mb-10 max-w-xl mx-auto text-lg">
                Join 1,000+ institutions already using CampusOrbit to streamline operations and enhance learning outcomes.
              </p>
              <div className="flex gap-4 justify-center flex-wrap">
                <Link href="/demo">
                  <Button
                    size="lg"
                    className="bg-white text-blue-700 hover:bg-blue-50 shadow-xl gap-2 font-bold text-base px-8"
                  >
                    Request Demo
                    <ArrowRight className="h-4 w-4" />
                  </Button>
                </Link>
                <Link href="/contact">
                  <Button
                    size="lg"
                    variant="outline"
                    className="text-white border-white/40 hover:bg-white/10 hover:text-white text-base px-8"
                  >
                    Contact Sales
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  )
}
