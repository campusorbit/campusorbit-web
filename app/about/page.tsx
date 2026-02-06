'use client'

import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { Navbar } from '@/components/navbar'
import { Footer } from '@/components/footer'
import {
    ArrowRight,
    Heart,
    Lightbulb,
    Shield,
    Users,
    Target,
    Award,
    Globe,
    GraduationCap,
    Sparkles,
    CheckCircle2,
} from 'lucide-react'

const values = [
    {
        icon: Lightbulb,
        title: 'Innovation',
        desc: 'We push the boundaries of edtech with AI-powered tools and cutting-edge technology to redefine how institutions operate.',
        gradient: 'from-amber-500 to-orange-500',
        bg: 'bg-amber-50',
    },
    {
        icon: Shield,
        title: 'Trust & Security',
        desc: 'Data protection is non-negotiable. We implement enterprise-grade security to keep your institution\'s data safe.',
        gradient: 'from-blue-500 to-indigo-500',
        bg: 'bg-blue-50',
    },
    {
        icon: Heart,
        title: 'Quality First',
        desc: 'Every feature is purpose-built for education, tested rigorously, and designed to deliver real impact from day one.',
        gradient: 'from-rose-500 to-pink-500',
        bg: 'bg-rose-50',
    },
    {
        icon: Users,
        title: 'Community',
        desc: 'We grow alongside our partner institutions, listening to feedback and building features that solve real challenges.',
        gradient: 'from-emerald-500 to-teal-500',
        bg: 'bg-emerald-50',
    },
]

const milestones = [
    { year: '2020', title: 'Founded', desc: 'CampusOrbit launched with a vision to digitize Indian education.' },
    { year: '2021', title: 'First 100 Schools', desc: 'Rapid adoption across K-12 schools in major metros.' },
    { year: '2022', title: 'LMS Launch', desc: 'Introduced AI-powered learning management system.' },
    { year: '2023', title: 'CRM Module', desc: 'Added admission CRM with lead pipeline management.' },
    { year: '2024', title: 'Multi-Campus', desc: 'Enterprise multi-branch management for school chains.' },
    { year: '2025', title: '1000+ Institutions', desc: 'Crossed the milestone of 1,000 partner institutions.' },
]

const team = [
    { name: 'Amit Patel', role: 'CEO & Co-Founder', initials: 'AP' },
    { name: 'Sneha Reddy', role: 'CTO & Co-Founder', initials: 'SR' },
    { name: 'Vikram Singh', role: 'VP of Product', initials: 'VS' },
    { name: 'Priya Nair', role: 'Head of Engineering', initials: 'PN' },
    { name: 'Rohit Sharma', role: 'Head of Sales', initials: 'RS' },
    { name: 'Ananya Gupta', role: 'Head of Design', initials: 'AG' },
]

export default function AboutPage() {
    return (
        <div className="min-h-screen bg-white">
            <Navbar />

            {/* ═══ Hero ═══ */}
            <section className="relative overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-br from-blue-600 via-indigo-600 to-violet-700" />
                <div className="absolute inset-0 opacity-20" style={{ backgroundImage: 'radial-gradient(circle at 20% 50%, rgba(255,255,255,0.2) 0%, transparent 50%), radial-gradient(circle at 80% 30%, rgba(255,255,255,0.15) 0%, transparent 50%)' }} />
                <div className="absolute inset-0 opacity-[0.04]" style={{ backgroundImage: 'linear-gradient(rgba(255,255,255,1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,1) 1px, transparent 1px)', backgroundSize: '60px 60px' }} />

                <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-28 text-center text-white">
                    <div className="inline-flex items-center gap-2 bg-white/15 backdrop-blur-sm rounded-full px-4 py-1.5 text-sm font-medium mb-6 border border-white/20">
                        <Sparkles className="h-4 w-4" />
                        Our Story
                    </div>
                    <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight mb-6">
                        Transforming Education, <br className="hidden sm:block" />
                        <span className="text-yellow-300">One Campus at a Time</span>
                    </h1>
                    <p className="text-lg text-blue-100 max-w-2xl mx-auto leading-relaxed">
                        We started with a simple belief: every educational institution — regardless of size or budget —
                        deserves access to world-class management tools.
                    </p>
                </div>
                <div className="absolute bottom-0 left-0 right-0">
                    <svg viewBox="0 0 1440 60" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full"><path d="M0 60V30C240 5 480 0 720 15C960 30 1200 50 1440 30V60H0Z" fill="white" /></svg>
                </div>
            </section>

            {/* ═══ Mission & Vision ═══ */}
            <section className="py-20">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="grid md:grid-cols-2 gap-8">
                        <div className="bg-gradient-to-br from-blue-50 to-indigo-50 rounded-3xl p-8 sm:p-10 border border-blue-100">
                            <div className="inline-flex h-12 w-12 rounded-xl bg-blue-100 items-center justify-center mb-5">
                                <Target className="h-6 w-6 text-blue-600" />
                            </div>
                            <h3 className="text-2xl font-extrabold mb-4">Our Mission</h3>
                            <p className="text-muted-foreground leading-relaxed">
                                To empower educational institutions with an integrated, affordable, and intelligent
                                management ecosystem that simplifies operations and elevates the quality of education.
                            </p>
                        </div>
                        <div className="bg-gradient-to-br from-violet-50 to-purple-50 rounded-3xl p-8 sm:p-10 border border-violet-100">
                            <div className="inline-flex h-12 w-12 rounded-xl bg-violet-100 items-center justify-center mb-5">
                                <Globe className="h-6 w-6 text-violet-600" />
                            </div>
                            <h3 className="text-2xl font-extrabold mb-4">Our Vision</h3>
                            <p className="text-muted-foreground leading-relaxed">
                                To become the global standard for education management — a platform that every school,
                                college, and university trusts to run their campus seamlessly.
                            </p>
                        </div>
                    </div>
                </div>
            </section>

            {/* ═══ Values ═══ */}
            <section className="py-20 bg-slate-50">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-16">
                        <h2 className="text-3xl sm:text-4xl font-extrabold mb-4">Our Core Values</h2>
                        <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
                            The principles that guide everything we build and every decision we make.
                        </p>
                    </div>

                    <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
                        {values.map((v, idx) => (
                            <div
                                key={idx}
                                className="group bg-white rounded-2xl border border-slate-200 p-7 hover:shadow-xl hover:border-blue-200 transition-all duration-300"
                            >
                                <div className={`inline-flex h-12 w-12 rounded-xl ${v.bg} items-center justify-center mb-5 group-hover:scale-110 transition-transform`}>
                                    <v.icon className="h-6 w-6 text-slate-700" />
                                </div>
                                <h3 className="font-bold text-lg mb-2">{v.title}</h3>
                                <p className="text-sm text-muted-foreground leading-relaxed">{v.desc}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* ═══ Timeline ═══ */}
            <section className="py-20">
                <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-16">
                        <h2 className="text-3xl sm:text-4xl font-extrabold mb-4">Our Journey</h2>
                        <p className="text-muted-foreground text-lg">From a small idea to powering 1,000+ institutions.</p>
                    </div>

                    <div className="relative">
                        {/* Timeline line */}
                        <div className="absolute left-[20px] md:left-1/2 md:-translate-x-px top-0 bottom-0 w-0.5 bg-blue-200" />

                        <div className="space-y-10">
                            {milestones.map((m, idx) => (
                                <div key={idx} className={`relative flex items-start gap-6 md:gap-12 ${idx % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'}`}>
                                    {/* Dot */}
                                    <div className="absolute left-[20px] md:left-1/2 md:-translate-x-1/2 h-10 w-10 rounded-full bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center z-10 shadow-md">
                                        <span className="text-white text-xs font-bold">{m.year.slice(-2)}</span>
                                    </div>

                                    {/* Content */}
                                    <div className={`ml-16 md:ml-0 md:w-[calc(50%-3rem)] ${idx % 2 === 0 ? 'md:text-right' : 'md:text-left'}`}>
                                        <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm hover:shadow-md transition-shadow">
                                            <span className="text-xs font-bold text-blue-600 uppercase tracking-wider">{m.year}</span>
                                            <h3 className="font-bold text-lg mt-1 mb-2">{m.title}</h3>
                                            <p className="text-sm text-muted-foreground">{m.desc}</p>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </section>

            {/* ═══ Team ═══ */}
            <section className="py-20 bg-slate-50">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-16">
                        <h2 className="text-3xl sm:text-4xl font-extrabold mb-4">Meet Our Leadership</h2>
                        <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
                            A passionate team of educators, engineers, and entrepreneurs building the future of edtech.
                        </p>
                    </div>

                    <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
                        {team.map((t, idx) => (
                            <div
                                key={idx}
                                className="group bg-white rounded-2xl border border-slate-200 p-8 text-center hover:shadow-xl hover:border-blue-200 transition-all duration-300"
                            >
                                <div className="h-20 w-20 mx-auto rounded-2xl bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center text-white font-bold text-2xl mb-5 group-hover:scale-110 transition-transform shadow-lg">
                                    {t.initials}
                                </div>
                                <h3 className="font-bold text-lg mb-1">{t.name}</h3>
                                <p className="text-sm text-muted-foreground">{t.role}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* ═══ CTA ═══ */}
            <section className="py-20">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="relative rounded-3xl overflow-hidden">
                        <div className="absolute inset-0 bg-gradient-to-br from-blue-600 via-indigo-600 to-violet-700" />
                        <div className="absolute inset-0 opacity-20" style={{ backgroundImage: 'radial-gradient(circle at 30% 40%, rgba(255,255,255,0.2) 0%, transparent 50%)' }} />
                        <div className="relative p-10 sm:p-16 text-center text-white">
                            <h2 className="text-3xl sm:text-4xl font-extrabold mb-4">Join Our Mission</h2>
                            <p className="text-blue-100 mb-8 max-w-xl mx-auto text-lg">
                                Be part of the movement transforming education across India and beyond.
                            </p>
                            <div className="flex gap-4 justify-center flex-wrap">
                                <Link href="/demo">
                                    <Button size="lg" className="bg-white text-blue-700 hover:bg-blue-50 shadow-xl gap-2 font-bold text-base px-8">
                                        Request Demo <ArrowRight className="h-4 w-4" />
                                    </Button>
                                </Link>
                                <Link href="/contact">
                                    <Button size="lg" variant="outline" className="text-white border-white/40 hover:bg-white/10 hover:text-white text-base px-8">
                                        Get in Touch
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
