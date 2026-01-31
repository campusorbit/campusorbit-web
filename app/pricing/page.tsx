'use client'

import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { Check, GraduationCap, ArrowRight, Sparkles, Shield, Rocket } from 'lucide-react'

/* ── Plan data ── */
const plans = [
  {
    name: 'Base',
    icon: Shield,
    tagline: 'Run Your School Smoothly',
    description: 'Everything you need to digitize daily school operations and communicate effectively with parents and students.',
    bestFor: 'Small & budget schools starting digital adoption',
    gradient: 'from-sky-500 to-blue-600',
    lightGradient: 'from-sky-50 to-blue-50',
    accent: 'text-sky-600',
    accentBg: 'bg-sky-100',
    ring: 'ring-sky-200',
    badge: '🟦',
    featureLabel: 'Included Features',
    features: [
      'Enquiry & Admission Management',
      'Student Information Management (SIS)',
      'Faculty & Staff Management',
      'Document Management',
      'Fee Management (Online & Offline)',
      'Bank Deposit & Fee Reconciliation',
      'Secure Fee Payment Gateway',
      'Class, Section & Group Management',
      'Management Dashboard & Basic Analytics',
      'AI Assistant for Teachers & Students',
      'Internal School Feed (Announcements & Updates)',
      'Messaging with Push Notifications',
      'SMS Integration',
      'Academic Calendar & Events',
      'Transport Management',
      'Custom Creatives with School Name',
      'Student Attendance with Parent Notifications',
    ],
  },
  {
    name: 'Standard',
    icon: Sparkles,
    tagline: 'Empower Academic & Administrative Growth',
    description: 'Advanced tools to manage academics, assessments, transport, and internal operations more efficiently.',
    bestFor: 'Growing schools focused on quality and control',
    gradient: 'from-blue-600 to-indigo-700',
    lightGradient: 'from-blue-50 to-indigo-50',
    accent: 'text-blue-600',
    accentBg: 'bg-blue-100',
    ring: 'ring-blue-300',
    badge: '🟨',
    popular: true,
    featureLabel: 'Everything in Base, plus',
    features: [
      'Custom Sender ID for SMS',
      'Offline Exams & Custom Report Cards',
      'Online Exams & Assessments',
      'Courses & Lesson Planning',
      'Smart Timetable with Teacher Substitution',
      'Transport GPS Tracking with Parent View',
      'Library Management (Barcode Enabled)',
      'Branded Creatives with School Logo',
      'Teacher Attendance & Leave Management',
      'Expense Tracking & Budget Management',
      'Inventory Management (Purchase & Sales)',
      'Advanced & Unlimited Custom Reports',
    ],
  },
  {
    name: 'Premium',
    icon: Rocket,
    tagline: 'Scale with Automation & Integrations',
    description: 'Enterprise-grade features for large schools, chains, and institutions that demand full operational control.',
    bestFor: 'Multi-branch schools & institutions scaling fast',
    gradient: 'from-violet-600 to-purple-700',
    lightGradient: 'from-violet-50 to-purple-50',
    accent: 'text-violet-600',
    accentBg: 'bg-violet-100',
    ring: 'ring-violet-200',
    badge: '🟪',
    featureLabel: 'Everything in Standard, plus',
    features: [
      'Online Classes with Auto Attendance',
      'Recorded Online Classes',
      'School Online Store (Books, Uniforms, Fees, etc.)',
      'Biometric Teacher Attendance Integration',
      'Vendor & Third-Party Management',
      'Multi-Branch / Multi-Campus Management',
      'Payroll & Salary Management',
      'School Website Management',
      'Secure REST APIs for Integrations',
      'Priority Support & Dedicated Account Manager',
    ],
  },
]

/* ── Modules ── */
const modules = [
  { emoji: '📋', title: 'Student Information System', desc: 'Complete student records, enrollment, and profile management' },
  { emoji: '📅', title: 'Attendance & Timetable', desc: 'Digital attendance tracking and automated scheduling' },
  { emoji: '📝', title: 'Examinations', desc: 'Online & offline exams, grading, and report card generation' },
  { emoji: '💳', title: 'Fee Management', desc: 'Online/offline payments, receipts, and due tracking' },
  { emoji: '👨‍👩‍👧', title: 'Parent Portal & Staff Management', desc: 'Real-time updates for parents, staff records and HR' },
  { emoji: '🎓', title: 'Admissions & Account Management', desc: 'Enquiry to enrollment pipeline and financial accounts' },
  { emoji: '🏢', title: 'HR & Payroll, Library, Inventory, Transport', desc: 'Full back-office operations suite' },
  { emoji: '📚', title: 'Learning Management (LMS) & Assessments', desc: 'Course materials, assignments, and online learning' },
  { emoji: '📊', title: 'Reporting & Grade Management', desc: 'Analytics dashboards and custom report generation' },
]

/* ── Comparison rows ── */
const comparison = [
  { feature: 'Student Information System (SIS)', plans: [true, true, true] },
  { feature: 'Fee Management (Online & Offline)', plans: [true, true, true] },
  { feature: 'Secure Payment Gateway', plans: [true, true, true] },
  { feature: 'AI Assistant for Teachers & Students', plans: [true, true, true] },
  { feature: 'SMS & Push Notifications', plans: [true, true, true] },
  { feature: 'Transport Management', plans: [true, true, true] },
  { feature: 'Online Exams & Custom Report Cards', plans: [false, true, true] },
  { feature: 'Smart Timetable with Substitution', plans: [false, true, true] },
  { feature: 'GPS Tracking with Parent View', plans: [false, true, true] },
  { feature: 'Library & Inventory Management', plans: [false, true, true] },
  { feature: 'Online Classes with Recording', plans: [false, false, true] },
  { feature: 'Biometric Teacher Attendance', plans: [false, false, true] },
  { feature: 'Multi-Branch / Multi-Campus', plans: [false, false, true] },
  { feature: 'Payroll & Salary Management', plans: [false, false, true] },
  { feature: 'REST API & Priority Support', plans: [false, false, true] },
]

export default function PricingPage() {
  return (
    <div className="min-h-screen bg-white">
      {/* ═══ Nav ═══ */}
      <header className="sticky top-0 z-40 border-b border-border bg-white/80 backdrop-blur-sm">
        <div className="max-w-7xl mx-auto flex h-16 items-center justify-between px-6">
          <Link href="/" className="flex items-center gap-2">
            <div className="h-9 w-9 rounded-lg bg-gradient-to-br from-blue-600 to-indigo-600 flex items-center justify-center">
              <GraduationCap className="h-5 w-5 text-white" />
            </div>
            <span className="font-bold text-lg">CampusOrbit</span>
          </Link>
          <div className="flex items-center gap-3">
            <Link href="/dashboard"><Button variant="outline" size="sm">Dashboard</Button></Link>
            <Link href="/"><Button size="sm">Home</Button></Link>
          </div>
        </div>
      </header>

      <main>
        {/* ═══ Hero ═══ */}
        <section className="relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-br from-blue-600 via-indigo-600 to-violet-700" />
          <div className="absolute inset-0 opacity-30" style={{ backgroundImage: 'radial-gradient(circle at 20% 50%, rgba(255,255,255,0.15) 0%, transparent 50%), radial-gradient(circle at 80% 50%, rgba(255,255,255,0.1) 0%, transparent 50%)' }} />
          <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 text-center text-white">
            <div className="inline-flex items-center gap-2 bg-white/15 backdrop-blur-sm rounded-full px-4 py-1.5 text-sm font-medium mb-6 border border-white/20">
              <Sparkles className="h-4 w-4" />
              Smart School ERP built for Indian institutions
            </div>
            <h1 className="text-4xl sm:text-5xl font-extrabold mb-4 tracking-tight">
              Excellence Made <span className="text-yellow-300">Affordable</span>
            </h1>
            <p className="text-lg text-blue-100 max-w-2xl mx-auto">
              Flexible plans designed to fit every school&apos;s size, needs, and budget
            </p>
          </div>
          {/* wave divider */}
          <div className="absolute bottom-0 left-0 right-0">
            <svg viewBox="0 0 1440 60" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full"><path d="M0 60V30C240 5 480 0 720 15C960 30 1200 50 1440 30V60H0Z" fill="white" /></svg>
          </div>
        </section>

        {/* ═══ Plan Cards ═══ */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-4 pb-24">
          <div className="grid lg:grid-cols-3 gap-6">
            {plans.map((plan) => {
              const Icon = plan.icon
              return (
                <div
                  key={plan.name}
                  className={`relative rounded-2xl overflow-hidden transition-all hover:shadow-xl ${plan.popular
                    ? 'shadow-xl ring-2 ring-blue-500/30 lg:-mt-4 lg:mb-0'
                    : 'shadow-md'
                    }`}
                >
                  {/* card top gradient bar */}
                  <div className={`h-2 bg-gradient-to-r ${plan.gradient}`} />

                  {plan.popular && (
                    <div className="absolute top-4 right-4">
                      <span className="bg-gradient-to-r from-blue-600 to-indigo-600 text-white text-xs font-bold px-3 py-1 rounded-full shadow-lg">
                        POPULAR
                      </span>
                    </div>
                  )}

                  <div className="bg-white p-6 sm:p-8">
                    {/* badge + icon */}
                    <div className="flex items-center gap-3 mb-4">
                      <div className={`h-14 w-14 rounded-2xl bg-gradient-to-br ${plan.gradient} flex items-center justify-center shadow-lg`}>
                        <Icon className="h-7 w-7 text-white" />
                      </div>
                      <div>
                        <div className="text-xs mb-0.5">{plan.badge} {plan.name} Plan</div>
                        <h3 className="text-xl font-extrabold">{plan.name}</h3>
                      </div>
                    </div>

                    <p className={`text-sm font-semibold ${plan.accent} mb-2`}>{plan.tagline}</p>
                    <p className="text-sm text-muted-foreground leading-relaxed mb-3">{plan.description}</p>
                    <p className="text-xs text-muted-foreground mb-6">
                      <span className="font-semibold text-foreground">Best for:</span> {plan.bestFor}
                    </p>

                    <Button className={`w-full bg-gradient-to-r ${plan.gradient} hover:opacity-90 text-white shadow-md border-0`} size="lg">
                      Request Demo
                      <ArrowRight className="h-4 w-4 ml-2" />
                    </Button>
                  </div>

                  {/* features */}
                  <div className={`bg-gradient-to-b ${plan.lightGradient} p-6 sm:p-8 border-t`}>
                    <h4 className="font-bold text-sm mb-3">{plan.featureLabel}</h4>
                    <ul className="space-y-2">
                      {plan.features.map((f, idx) => (
                        <li key={idx} className="flex items-start gap-2.5 text-sm">
                          <div className={`h-5 w-5 rounded-full ${plan.accentBg} flex items-center justify-center flex-shrink-0 mt-0.5`}>
                            <Check className={`h-3 w-3 ${plan.accent}`} />
                          </div>
                          <span>{f}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              )
            })}
          </div>
        </section>

        {/* ═══ Comparison Table ═══ */}
        <section className="bg-slate-50 py-20 border-t">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-3xl font-bold text-center mb-3">Feature Comparison</h2>
            <p className="text-muted-foreground text-center mb-10">See what&apos;s included in each plan at a glance</p>
            <div className="bg-white rounded-2xl shadow-sm border overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="bg-slate-50">
                      <th className="text-left py-4 px-6 font-semibold text-sm">Feature</th>
                      {plans.map((p) => (
                        <th key={p.name} className="text-center py-4 px-4">
                          <div className={`inline-flex items-center gap-1.5 text-sm font-bold ${p.accent}`}>
                            <p.icon className="h-4 w-4" />
                            {p.name}
                          </div>
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {comparison.map((row, idx) => (
                      <tr key={idx} className="border-t hover:bg-blue-50/30 transition-colors">
                        <td className="py-3.5 px-6 text-sm">{row.feature}</td>
                        {row.plans.map((has, pidx) => (
                          <td key={pidx} className="text-center py-3.5 px-4">
                            {has ? (
                              <div className={`inline-flex h-6 w-6 rounded-full items-center justify-center ${plans[pidx].accentBg}`}>
                                <Check className={`h-3.5 w-3.5 ${plans[pidx].accent}`} />
                              </div>
                            ) : (
                              <span className="text-slate-300 text-lg">—</span>
                            )}
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </section>

        {/* ═══ What's Included ═══ */}
        <section className="py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-14">
              <h2 className="text-3xl font-bold mb-3">Everything You Need to Run Your Institution</h2>
              <p className="text-muted-foreground max-w-2xl mx-auto">
                Every plan includes access to our core module suite. Higher tiers unlock advanced features.
              </p>
            </div>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {modules.map((m, idx) => (
                <div
                  key={idx}
                  className="group rounded-2xl border border-slate-200 p-6 hover:shadow-lg hover:border-blue-200 transition-all bg-white"
                >
                  <div className="text-3xl mb-3">{m.emoji}</div>
                  <h3 className="font-bold text-base mb-1.5">{m.title}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">{m.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ═══ FAQ ═══ */}
        <section className="bg-slate-50 border-t py-20">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-3xl font-bold text-center mb-12">Frequently Asked Questions</h2>
            <div className="space-y-4">
              {[
                { q: 'Can I upgrade my plan anytime?', a: 'Yes, you can upgrade or downgrade your plan at any time. Changes take effect immediately.' },
                { q: 'Is there a free trial?', a: 'Yes, we offer a 14-day free trial for all plans. No credit card required to start.' },
                { q: 'Do you offer bulk discounts?', a: 'Yes, for institutions with large user bases, we provide custom pricing. Contact our sales team.' },
                { q: 'What payment methods do you accept?', a: 'We accept credit cards, debit cards, net banking, and bank transfers through our integrated payment gateways.' },
                { q: 'What happens to my data if I cancel?', a: 'Your data is yours. We provide a 30-day grace period to export all data before deletion.' },
                { q: 'Is there a setup fee?', a: 'No setup fees. We help you get started for free and offer migration assistance.' },
              ].map((faq, idx) => (
                <details key={idx} className="group bg-white border border-slate-200 rounded-xl overflow-hidden">
                  <summary className="cursor-pointer px-6 py-4 font-semibold text-sm flex items-center justify-between hover:bg-blue-50/30 transition-colors">
                    {faq.q}
                    <span className="text-muted-foreground group-open:rotate-45 transition-transform text-lg">+</span>
                  </summary>
                  <div className="px-6 pb-4 text-sm text-muted-foreground leading-relaxed">{faq.a}</div>
                </details>
              ))}
            </div>
          </div>
        </section>

        {/* ═══ CTA ═══ */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <div className="relative rounded-3xl overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-br from-blue-600 via-indigo-600 to-violet-700" />
            <div className="absolute inset-0 opacity-20" style={{ backgroundImage: 'radial-gradient(circle at 30% 40%, rgba(255,255,255,0.2) 0%, transparent 50%)' }} />
            <div className="relative p-10 sm:p-16 text-center text-white">
              <h2 className="text-3xl sm:text-4xl font-extrabold mb-4">Ready to Transform Your Institution?</h2>
              <p className="text-blue-100 mb-8 max-w-xl mx-auto">
                Join thousands of schools and colleges using CampusOrbit
              </p>
              <div className="flex gap-4 justify-center flex-wrap">
                <Link href="/dashboard">
                  <Button size="lg" className="bg-white text-blue-700 hover:bg-blue-50 shadow-lg gap-2 font-bold">
                    Get Started Free
                    <ArrowRight className="h-4 w-4" />
                  </Button>
                </Link>
                <Button size="lg" variant="outline" className="text-white border-white/40 hover:bg-white/10 hover:text-white">
                  Schedule Demo
                </Button>
              </div>
            </div>
          </div>
        </section>
      </main>
    </div>
  )
}
