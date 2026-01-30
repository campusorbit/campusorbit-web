'use client'

import Link from 'next/link'
import { Button } from '@/components/ui/button'
import {
  BarChart3,
  BookOpen,
  Users,
  Zap,
  TrendingUp,
  MapPin,
  GraduationCap,
  Lock,
  Gauge,
} from 'lucide-react'

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-card to-background">
      {/* Navigation */}
      <nav className="border-b border-border bg-card/80 backdrop-blur-sm sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex h-16 items-center justify-between">
            <div className="flex items-center gap-2 font-bold text-2xl">
              <GraduationCap className="h-7 w-7 text-primary" />
              <span>CampusOrbit</span>
            </div>
            <div className="flex items-center gap-3">
              <Link href="/pricing">
                <Button variant="outline">Pricing</Button>
              </Link>
              <Link href="/dashboard">
                <Button>Launch Dashboard</Button>
              </Link>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="text-center mb-16">
          <h1 className="text-5xl sm:text-6xl font-bold text-balance mb-6">
            The Complete Education <span className="text-primary">Platform</span>
          </h1>
          <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto text-balance">
            One integrated ecosystem combining ERP, LMS, and CRM. Manage operations, engage learners, and grow admissions.
          </p>
          <div className="flex gap-4 justify-center">
            <Link href="/dashboard">
              <Button size="lg">Get Started</Button>
            </Link>
            <Link href="/pricing">
              <Button variant="outline" size="lg">View Pricing</Button>
            </Link>
          </div>
        </div>

        {/* Key Metrics */}
        <div className="grid grid-cols-3 gap-4 mb-24 sm:grid-cols-3 md:gap-6">
          <div className="bg-card border border-border rounded-lg p-4 sm:p-6 text-center">
            <div className="text-2xl sm:text-3xl font-bold text-primary">1000+</div>
            <div className="text-sm text-muted-foreground">Institutions</div>
          </div>
          <div className="bg-card border border-border rounded-lg p-4 sm:p-6 text-center">
            <div className="text-2xl sm:text-3xl font-bold text-primary">500K+</div>
            <div className="text-sm text-muted-foreground">Students</div>
          </div>
          <div className="bg-card border border-border rounded-lg p-4 sm:p-6 text-center">
            <div className="text-2xl sm:text-3xl font-bold text-primary">99.8%</div>
            <div className="text-sm text-muted-foreground">Uptime</div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <h2 className="text-4xl font-bold text-center mb-16">Complete Modules</h2>
        <div className="grid md:grid-cols-2 lg:grid-cols-5 gap-6">
          {[
            { icon: BarChart3, label: 'Financial Hub', desc: 'Fee management & payment gateways' },
            { icon: TrendingUp, label: 'Operations', desc: 'GPS tracking & attendance' },
            { icon: Gauge, label: 'Inventory', desc: 'Asset & vendor management' },
            { icon: BookOpen, label: 'Learning', desc: 'Courses & AI evaluation' },
            { icon: Users, label: 'CRM', desc: 'Lead pipeline & admissions' },
          ].map((feature, idx) => (
            <div key={idx} className="bg-card border border-border rounded-lg p-6 hover:border-primary/50 transition-colors">
              <feature.icon className="h-8 w-8 text-primary mb-4" />
              <h3 className="font-semibold mb-2">{feature.label}</h3>
              <p className="text-sm text-muted-foreground">{feature.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Modules Deep Dive */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="space-y-16">
          {/* ERP */}
          <div className="grid md:grid-cols-2 gap-8 items-center">
            <div>
              <h3 className="text-3xl font-bold mb-4">Operational ERP</h3>
              <p className="text-muted-foreground mb-6">
                The nervous system of your institution. Manage finances, operations, HR, and inventory in one place.
              </p>
              <ul className="space-y-3">
                {[
                  'Real-time fee collection tracking',
                  'Multiple payment gateway integration',
                  'Biometric attendance system',
                  'GPS-based transport tracking',
                  'Student E-wallet & eNACH support',
                ].map((item, idx) => (
                  <li key={idx} className="flex items-center gap-3">
                    <div className="h-2 w-2 bg-primary rounded-full" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="bg-card border border-border rounded-lg p-8 h-64 flex items-center justify-center">
              <div className="text-center text-muted-foreground">
                <BarChart3 className="h-16 w-16 mx-auto mb-4 opacity-50" />
                <p>Dashboard Preview</p>
              </div>
            </div>
          </div>

          {/* LMS */}
          <div className="grid md:grid-cols-2 gap-8 items-center">
            <div className="bg-card border border-border rounded-lg p-8 h-64 flex items-center justify-center order-2 md:order-1">
              <div className="text-center text-muted-foreground">
                <BookOpen className="h-16 w-16 mx-auto mb-4 opacity-50" />
                <p>Learning Dashboard</p>
              </div>
            </div>
            <div className="order-1 md:order-2">
              <h3 className="text-3xl font-bold mb-4">Advanced LMS</h3>
              <p className="text-muted-foreground mb-6">
                The learning hub powered by AI. Create engaging courses and automate grading.
              </p>
              <ul className="space-y-3">
                {[
                  'AI-powered exam evaluation',
                  'Tailored ChatGPT for educators',
                  'Topic-based question banks',
                  'Automated report card generation',
                  'Timetable substitution management',
                ].map((item, idx) => (
                  <li key={idx} className="flex items-center gap-3">
                    <div className="h-2 w-2 bg-primary rounded-full" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* CRM */}
          <div className="grid md:grid-cols-2 gap-8 items-center">
            <div>
              <h3 className="text-3xl font-bold mb-4">Admission CRM</h3>
              <p className="text-muted-foreground mb-6">
                The growth engine for admissions. Convert inquiries to enrollments with automation.
              </p>
              <ul className="space-y-3">
                {[
                  'QR-based inquiry tracking',
                  'Lead pipeline management',
                  'Automated engagement workflows',
                  'Social media integration',
                  'Multi-channel inquiry handling',
                ].map((item, idx) => (
                  <li key={idx} className="flex items-center gap-3">
                    <div className="h-2 w-2 bg-primary rounded-full" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="bg-card border border-border rounded-lg p-8 h-64 flex items-center justify-center">
              <div className="text-center text-muted-foreground">
                <Users className="h-16 w-16 mx-auto mb-4 opacity-50" />
                <p>Lead Pipeline</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Role-Based Access */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <h2 className="text-4xl font-bold text-center mb-16">Built for Every User</h2>
        <div className="grid md:grid-cols-3 gap-8">
          {[
            {
              role: 'Administrators',
              icon: '👨‍💼',
              features: ['Complete institution control', 'Financial analytics', 'Staff management', 'Multi-campus support'],
            },
            {
              role: 'Educators',
              icon: '👩‍🏫',
              features: ['Course management', 'Grade tracking', 'AI evaluation tools', 'Attendance automation'],
            },
            {
              role: 'Students & Parents',
              icon: '👨‍🎓',
              features: ['Assignment tracking', 'Grade monitoring', 'Fee status', 'Campus announcements'],
            },
          ].map((item, idx) => (
            <div key={idx} className="bg-card border border-border rounded-lg p-8">
              <div className="text-5xl mb-4">{item.icon}</div>
              <h3 className="text-2xl font-bold mb-4">{item.role}</h3>
              <ul className="space-y-2">
                {item.features.map((feature, fidx) => (
                  <li key={fidx} className="text-sm text-muted-foreground">
                    ✓ {feature}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      {/* Security */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="bg-card border border-border rounded-lg p-12">
          <div className="flex gap-4 items-start mb-8">
            <Lock className="h-8 w-8 text-primary flex-shrink-0 mt-1" />
            <div>
              <h3 className="text-2xl font-bold mb-4">Enterprise Security</h3>
              <p className="text-muted-foreground mb-6">
                Your data is protected with bank-level encryption, regular audits, and GDPR compliance.
              </p>
              <div className="grid sm:grid-cols-2 gap-6">
                <div>
                  <div className="font-semibold mb-2">Data Protection</div>
                  <p className="text-sm text-muted-foreground">End-to-end encryption for all sensitive information</p>
                </div>
                <div>
                  <div className="font-semibold mb-2">Role-Based Access</div>
                  <p className="text-sm text-muted-foreground">Granular permissions for every user level</p>
                </div>
                <div>
                  <div className="font-semibold mb-2">Regular Audits</div>
                  <p className="text-sm text-muted-foreground">Continuous security monitoring and updates</p>
                </div>
                <div>
                  <div className="font-semibold mb-2">GDPR Compliant</div>
                  <p className="text-sm text-muted-foreground">Full compliance with global data regulations</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="bg-card border border-primary rounded-lg p-12 text-center">
          <h2 className="text-4xl font-bold mb-4">Ready to Transform Your Institution?</h2>
          <p className="text-muted-foreground mb-8">
            Join thousands of institutions using CampusOrbit to streamline operations and enhance learning outcomes.
          </p>
          <div className="flex gap-4 justify-center">
            <Link href="/dashboard">
              <Button size="lg">Explore Demo</Button>
            </Link>
            <Button variant="outline" size="lg">Schedule Demo</Button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border bg-card/50 mt-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="text-center text-muted-foreground text-sm">
            <p>&copy; 2026 CampusOrbit. Transforming Education with Technology.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}
