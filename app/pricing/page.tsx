'use client'

import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { Check, GraduationCap, ArrowRight } from 'lucide-react'

const plans = [
  {
    name: 'Base',
    letter: 'B',
    badgeColor: 'bg-orange-100 text-orange-600 border-orange-200',
    tagline: 'Streamline Essentials',
    description:
      'Manage core functionalities, collaboration with parents, and manage student data.',
    buttonVariant: 'outline' as const,
    highlight: 'All features',
    features: [
      'Enquiry / Admission',
      'Student Information Management',
      'Faculty Management',
      'Documents Management',
      'Fee Management (Online / Offline)',
      'Fee bank deposit Integration',
      'Fee Payment Gateway',
      'Session / Class / Groups',
      'Analytics / Dashboard for Management',
      'AI / Chat GPT for Teachers and Students',
      'Internal feed integrated with Social Media',
      'Messaging with push notifications',
      'SMS Integration',
      'Calendar',
      'Transport Management',
      'Creatives with institution Name',
      'Student Attendance with notifications',
    ],
  },
  {
    name: 'Standard',
    letter: 'S',
    badgeColor: 'bg-blue-100 text-blue-600 border-blue-200',
    tagline: 'Empower for Growth',
    description:
      'Unlock essential tools for academics and financial management, and more.',
    buttonVariant: 'default' as const,
    highlight: 'All features (Base+)',
    includesNote: 'Base plan and more..',
    features: [
      'Customer SenderID',
      'Offline Exams and Custom Report Cards',
      'Online Exams',
      'Courses and Lesson Planning',
      'Timetable with Substitution',
      'Transport GPS integration / Live tracking with parents',
      'Library Management with barcode',
      'Creatives with institution Logo',
      'Teacher attendance and Leave Management',
      'Expense Management',
      'Inventory Management with Purchase and Sales',
      'Unlimited Custom Reports',
    ],
  },
  {
    name: 'Premium',
    letter: 'P',
    badgeColor: 'bg-purple-100 text-purple-600 border-purple-200',
    tagline: 'Drive Efficiency',
    description:
      'Unleash the power of integrations, from devices & institutions, to HRMS, and beyond.',
    buttonVariant: 'outline' as const,
    highlight: 'All features (Standard+)',
    includesNote: 'Everything in Standard plan, plus ..',
    features: [
      'Online Classes with auto attendance',
      'Online Classes with Recording',
      'Online Store for Students and Parents',
      'Student Wallet',
      'Teacher attendance biometric integration',
      'Vendor Management',
      'Manage Multiple Branches',
      'Salary Management',
      'Website Management *',
      'Rest API for Integration',
    ],
  },
]

/* modules for the "What's Included" section */
const modules = [
  { icon: '📋', title: 'Student Information System', desc: 'Complete student records, enrollment, and profile management' },
  { icon: '📅', title: 'Attendance & Timetable', desc: 'Digital attendance tracking and automated scheduling' },
  { icon: '📝', title: 'Examinations', desc: 'Online & offline exams, grading, and report card generation' },
  { icon: '💳', title: 'Fee Management', desc: 'Online/offline payments, receipts, and due tracking' },
  { icon: '👨‍👩‍👧', title: 'Parent Portal & Staff Management', desc: 'Real-time updates for parents, staff records and HR' },
  { icon: '🎓', title: 'Admissions & Account Management', desc: 'Enquiry to enrollment pipeline and financial accounts' },
  { icon: '🏢', title: 'HR & Payroll, Library, Inventory, Transport', desc: 'Full back-office operations suite' },
  { icon: '📚', title: 'Learning Management (LMS) & Assessments', desc: 'Course materials, assignments, and online learning' },
  { icon: '📊', title: 'Reporting & Grade Management', desc: 'Analytics dashboards and custom report generation' },
]

export default function PricingPage() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-50/60 via-white to-blue-50/40">
      {/* Header */}
      <header className="sticky top-0 z-40 border-b border-border bg-white/80 backdrop-blur-sm">
        <div className="max-w-7xl mx-auto flex h-16 items-center justify-between px-6">
          <Link href="/" className="flex items-center gap-2">
            <div className="h-9 w-9 rounded-lg bg-primary flex items-center justify-center">
              <GraduationCap className="h-5 w-5 text-white" />
            </div>
            <span className="font-bold text-lg">CampusOrbit</span>
          </Link>
          <div className="flex items-center gap-3">
            <Link href="/dashboard">
              <Button variant="outline" size="sm">Dashboard</Button>
            </Link>
            <Link href="/">
              <Button size="sm">Home</Button>
            </Link>
          </div>
        </div>
      </header>

      <main>
        {/* Hero */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-12 text-center">
          <div className="inline-flex items-center gap-2 bg-blue-100 text-blue-700 rounded-full px-4 py-1.5 text-sm font-medium mb-6">
            <GraduationCap className="h-4 w-4" />
            Choose Your Plan
          </div>
          <h1 className="text-4xl sm:text-5xl font-extrabold mb-4">
            Simple, Transparent <span className="text-primary">Pricing</span>
          </h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Choose the perfect plan for your institution. Scale as you grow.
            No hidden fees. Cancel anytime.
          </p>
        </section>

        {/* ─── Pricing Cards ─── */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-20">
          <div className="grid md:grid-cols-3 gap-6 lg:gap-8">
            {plans.map((plan) => (
              <div
                key={plan.name}
                className={`bg-white rounded-2xl border shadow-sm hover:shadow-lg transition-all flex flex-col ${plan.name === 'Standard' ? 'border-primary/40 shadow-md ring-1 ring-primary/10 md:-mt-2 md:mb-0' : 'border-border'
                  }`}
              >
                {/* Card Header */}
                <div className="p-6 pb-4">
                  <div className={`h-14 w-14 rounded-xl border-2 flex items-center justify-center text-2xl font-bold mb-4 ${plan.badgeColor}`}>
                    {plan.letter}
                  </div>
                  <h3 className="text-2xl font-bold mb-1">{plan.name}</h3>
                  <p className="text-xs font-medium text-primary mb-2">{plan.tagline}</p>
                  <p className="text-sm text-muted-foreground leading-relaxed">{plan.description}</p>
                </div>

                {/* CTA */}
                <div className="px-6 pb-4">
                  <Button
                    className="w-full"
                    variant={plan.buttonVariant}
                    size="lg"
                  >
                    Request Demo
                  </Button>
                </div>

                {/* Feature List */}
                <div className="px-6 pb-6 flex-1">
                  <div className="border-t pt-4">
                    <h4 className="font-bold text-sm mb-3">{plan.highlight}</h4>
                    {plan.includesNote && (
                      <p className="text-xs font-medium text-primary mb-3">{plan.includesNote}</p>
                    )}
                    <ul className="space-y-2.5">
                      {plan.features.map((f, idx) => (
                        <li key={idx} className="flex items-start gap-2.5 text-sm text-foreground">
                          <Check className={`h-4 w-4 mt-0.5 flex-shrink-0 ${plan.name === 'Base' ? 'text-green-500' :
                              plan.name === 'Standard' ? 'text-blue-500' :
                                'text-purple-500'
                            }`} />
                          <span>{f}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* ─── What's Included ─── */}
        <section className="bg-white border-t border-b border-border py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-14">
              <h2 className="text-3xl font-bold mb-3">Everything You Need to Run Your Institution</h2>
              <p className="text-muted-foreground max-w-2xl mx-auto">
                Every plan includes access to our core module suite. Higher tiers unlock advanced features within each module.
              </p>
            </div>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {modules.map((m, idx) => (
                <div
                  key={idx}
                  className="group rounded-xl border border-border bg-gradient-to-br from-white to-blue-50/30 p-6 hover:shadow-md hover:border-primary/20 transition-all"
                >
                  <div className="text-3xl mb-3">{m.icon}</div>
                  <h3 className="font-bold text-base mb-1">{m.title}</h3>
                  <p className="text-sm text-muted-foreground">{m.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ─── FAQ ─── */}
        <section className="py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-3xl font-bold text-center mb-12">Frequently Asked Questions</h2>
            <div className="grid md:grid-cols-2 gap-6 max-w-5xl mx-auto">
              {[
                { q: 'Can I upgrade my plan anytime?', a: 'Yes, you can upgrade or downgrade your plan at any time. Changes take effect immediately.' },
                { q: 'What payment methods do you accept?', a: 'We accept credit cards, debit cards, net banking, and bank transfers through our integrated payment gateways.' },
                { q: 'Is there a free trial?', a: 'Yes, we offer a 14-day free trial for all plans. No credit card required to start.' },
                { q: 'Do you offer bulk discounts?', a: 'Yes, for institutions with large user bases, we provide custom pricing. Contact our sales team.' },
                { q: 'What happens to my data if I cancel?', a: 'Your data is yours. We provide a 30-day grace period to export all data before deletion.' },
                { q: 'Is there a setup fee?', a: 'No setup fees. We help you get started for free and offer migration assistance.' },
              ].map((faq, idx) => (
                <div key={idx} className="bg-white border border-border rounded-xl p-6 hover:shadow-sm transition-shadow">
                  <h3 className="font-bold mb-2">{faq.q}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">{faq.a}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ─── CTA ─── */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-20">
          <div className="bg-gradient-to-r from-primary to-blue-700 rounded-2xl p-10 sm:p-14 text-center text-white">
            <h2 className="text-3xl font-bold mb-4">Ready to Transform Your Institution?</h2>
            <p className="text-blue-100 mb-8 max-w-xl mx-auto">
              Join thousands of schools and colleges using CampusOrbit
            </p>
            <div className="flex gap-4 justify-center flex-wrap">
              <Link href="/dashboard">
                <Button size="lg" variant="secondary" className="gap-2 shadow-lg">
                  Get Started Free
                  <ArrowRight className="h-4 w-4" />
                </Button>
              </Link>
              <Button size="lg" variant="outline" className="text-white border-white/40 hover:bg-white/10 hover:text-white">
                Schedule Demo
              </Button>
            </div>
          </div>
        </section>
      </main>
    </div>
  )
}
