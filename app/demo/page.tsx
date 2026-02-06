'use client'

import { useState } from 'react'
import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { Navbar } from '@/components/navbar'
import { Footer } from '@/components/footer'
import {
    BarChart3,
    BookOpen,
    Users,
    Sparkles,
    ArrowRight,
    CheckCircle2,
    Play,
    Monitor,
    Smartphone,
    Shield,
    Clock,
    Zap,
    Calendar,
    Send,
    GraduationCap,
} from 'lucide-react'

const demoFeatures = [
    {
        icon: BarChart3,
        title: 'ERP Dashboard',
        desc: 'See how financial management, fee collection, and operational analytics work in real-time.',
    },
    {
        icon: BookOpen,
        title: 'LMS Experience',
        desc: 'Explore AI-powered course building, exam evaluation, and intelligent question banks.',
    },
    {
        icon: Users,
        title: 'CRM Pipeline',
        desc: 'Walk through the admission funnel — from first inquiry to final enrollment.',
    },
    {
        icon: Monitor,
        title: 'Multi-Campus View',
        desc: 'Experience centralized multi-branch oversight with role-based dashboards.',
    },
    {
        icon: Smartphone,
        title: 'Mobile Access',
        desc: 'See the parent and student mobile experience for attendance, grades, and notifications.',
    },
    {
        icon: Shield,
        title: 'Security Controls',
        desc: 'Understand our enterprise-grade security, role permissions, and data protection.',
    },
]

const demoSteps = [
    {
        step: '01',
        title: 'Submit Request',
        desc: 'Fill out the form with your institution details and preferred schedule.',
    },
    {
        step: '02',
        title: 'Get Matched',
        desc: 'Our solutions team reviews your needs and assigns a product specialist.',
    },
    {
        step: '03',
        title: 'Live Demo',
        desc: 'Join a personalized 30-minute walkthrough tailored to your institution type.',
    },
    {
        step: '04',
        title: 'Get Started',
        desc: 'Receive a custom proposal and start your 14-day free trial.',
    },
]

export default function DemoPage() {
    const [submitted, setSubmitted] = useState(false)

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault()
        setSubmitted(true)
        setTimeout(() => setSubmitted(false), 5000)
    }

    return (
        <div className="min-h-screen bg-white">
            <Navbar />

            {/* ═══ Hero ═══ */}
            <section className="relative overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-br from-blue-600 via-indigo-600 to-violet-700" />
                <div className="absolute inset-0 opacity-20" style={{ backgroundImage: 'radial-gradient(circle at 20% 50%, rgba(255,255,255,0.2) 0%, transparent 50%), radial-gradient(circle at 80% 30%, rgba(255,255,255,0.15) 0%, transparent 50%)' }} />
                <div className="absolute inset-0 opacity-[0.04]" style={{ backgroundImage: 'linear-gradient(rgba(255,255,255,1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,1) 1px, transparent 1px)', backgroundSize: '60px 60px' }} />

                <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-28">
                    <div className="grid lg:grid-cols-2 gap-12 items-center">
                        {/* Left */}
                        <div className="text-white animate-fade-in-up">
                            <div className="inline-flex items-center gap-2 bg-white/15 backdrop-blur-sm rounded-full px-4 py-1.5 text-sm font-medium mb-6 border border-white/20">
                                <Play className="h-4 w-4" />
                                Live Demo Experience
                            </div>
                            <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight mb-6 leading-[1.1]">
                                See CampusOrbit <br />
                                <span className="text-yellow-300">in Action</span>
                            </h1>
                            <p className="text-lg text-blue-100 mb-8 max-w-lg leading-relaxed">
                                Get a personalized walkthrough of our platform. See how CampusOrbit can transform
                                your institution&apos;s operations, learning, and admissions.
                            </p>
                            <div className="flex flex-wrap items-center gap-6 text-sm text-blue-200">
                                <div className="flex items-center gap-2">
                                    <Clock className="h-4 w-4" />
                                    <span>30-minute session</span>
                                </div>
                                <div className="flex items-center gap-2">
                                    <Zap className="h-4 w-4" />
                                    <span>No commitment</span>
                                </div>
                                <div className="flex items-center gap-2">
                                    <Calendar className="h-4 w-4" />
                                    <span>Pick your time</span>
                                </div>
                            </div>
                        </div>

                        {/* Right - Demo request form */}
                        <div className="animate-fade-in-up animation-delay-200">
                            <div className="bg-white rounded-3xl shadow-2xl p-8 sm:p-10">
                                {submitted ? (
                                    <div className="text-center py-12 animate-fade-in-up">
                                        <CheckCircle2 className="h-16 w-16 text-emerald-500 mx-auto mb-4" />
                                        <h3 className="text-xl font-bold mb-2">Demo Requested!</h3>
                                        <p className="text-muted-foreground text-sm">
                                            Our team will reach out within 24 hours to schedule your demo.
                                        </p>
                                    </div>
                                ) : (
                                    <>
                                        <h2 className="text-xl font-extrabold mb-1 text-foreground">Request a Demo</h2>
                                        <p className="text-sm text-muted-foreground mb-6">
                                            Fill in your details and we&apos;ll set up your personalized demo.
                                        </p>

                                        <form onSubmit={handleSubmit} className="space-y-4">
                                            <div className="grid sm:grid-cols-2 gap-4">
                                                <div>
                                                    <label className="block text-sm font-medium mb-1.5">Full Name *</label>
                                                    <input
                                                        type="text"
                                                        required
                                                        placeholder="John Doe"
                                                        className="w-full rounded-xl border border-slate-200 px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white"
                                                    />
                                                </div>
                                                <div>
                                                    <label className="block text-sm font-medium mb-1.5">Email *</label>
                                                    <input
                                                        type="email"
                                                        required
                                                        placeholder="john@school.edu"
                                                        className="w-full rounded-xl border border-slate-200 px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white"
                                                    />
                                                </div>
                                            </div>
                                            <div>
                                                <label className="block text-sm font-medium mb-1.5">Institution Name *</label>
                                                <input
                                                    type="text"
                                                    required
                                                    placeholder="Delhi Public School"
                                                    className="w-full rounded-xl border border-slate-200 px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white"
                                                />
                                            </div>
                                            <div className="grid sm:grid-cols-2 gap-4">
                                                <div>
                                                    <label className="block text-sm font-medium mb-1.5">Your Role</label>
                                                    <select className="w-full rounded-xl border border-slate-200 px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white text-muted-foreground">
                                                        <option value="">Select role</option>
                                                        <option value="principal">Principal / Director</option>
                                                        <option value="administrator">Administrator</option>
                                                        <option value="teacher">Teacher / Faculty</option>
                                                        <option value="it">IT Administrator</option>
                                                        <option value="other">Other</option>
                                                    </select>
                                                </div>
                                                <div>
                                                    <label className="block text-sm font-medium mb-1.5">Phone Number</label>
                                                    <input
                                                        type="tel"
                                                        placeholder="+91 98765 43210"
                                                        className="w-full rounded-xl border border-slate-200 px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white"
                                                    />
                                                </div>
                                            </div>
                                            <div>
                                                <label className="block text-sm font-medium mb-1.5">What are you most interested in?</label>
                                                <select className="w-full rounded-xl border border-slate-200 px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white text-muted-foreground">
                                                    <option value="">Select module</option>
                                                    <option value="erp">ERP (Finance, Operations, HR)</option>
                                                    <option value="lms">LMS (Learning & Courses)</option>
                                                    <option value="crm">CRM (Admissions & Leads)</option>
                                                    <option value="all">Complete Platform</option>
                                                </select>
                                            </div>
                                            <Button
                                                type="submit"
                                                size="lg"
                                                className="w-full bg-gradient-to-r from-blue-600 to-indigo-600 text-white border-0 shadow-md hover:opacity-90 gap-2 text-base mt-2"
                                            >
                                                Request Demo
                                                <Send className="h-4 w-4" />
                                            </Button>
                                            <p className="text-xs text-center text-muted-foreground">
                                                Free • No credit card required • Cancel anytime
                                            </p>
                                        </form>
                                    </>
                                )}
                            </div>
                        </div>
                    </div>
                </div>
                <div className="absolute bottom-0 left-0 right-0">
                    <svg viewBox="0 0 1440 60" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full"><path d="M0 60V30C240 5 480 0 720 15C960 30 1200 50 1440 30V60H0Z" fill="white" /></svg>
                </div>
            </section>

            {/* ═══ How It Works ═══ */}
            <section className="py-20">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-16">
                        <h2 className="text-3xl sm:text-4xl font-extrabold mb-4">How It Works</h2>
                        <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
                            From request to launch in four simple steps.
                        </p>
                    </div>

                    <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
                        {demoSteps.map((step, idx) => (
                            <div key={idx} className="relative group text-center">
                                {/* Connector line */}
                                {idx < demoSteps.length - 1 && (
                                    <div className="hidden lg:block absolute top-8 left-[60%] w-[80%] h-px bg-slate-200" />
                                )}

                                <div className="inline-flex h-16 w-16 rounded-2xl bg-gradient-to-br from-blue-600 to-indigo-600 items-center justify-center mb-5 shadow-lg group-hover:scale-110 transition-transform mx-auto">
                                    <span className="text-white font-extrabold text-lg">{step.step}</span>
                                </div>
                                <h3 className="font-bold text-base mb-2">{step.title}</h3>
                                <p className="text-sm text-muted-foreground leading-relaxed">{step.desc}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* ═══ What You'll See ═══ */}
            <section className="py-20 bg-slate-50">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-16">
                        <div className="inline-flex items-center gap-2 bg-blue-50 text-blue-700 rounded-full px-4 py-1.5 text-sm font-medium mb-4">
                            <Sparkles className="h-4 w-4" />
                            Demo Highlights
                        </div>
                        <h2 className="text-3xl sm:text-4xl font-extrabold mb-4">
                            What You&apos;ll <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-indigo-600">Experience</span>
                        </h2>
                        <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
                            Our demo is tailored to your institution type and covers the modules that matter most to you.
                        </p>
                    </div>

                    <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
                        {demoFeatures.map((feature, idx) => (
                            <div
                                key={idx}
                                className="group bg-white rounded-2xl border border-slate-200 p-7 hover:shadow-xl hover:border-blue-200 transition-all duration-300"
                            >
                                <div className="inline-flex h-12 w-12 rounded-xl bg-blue-50 items-center justify-center mb-5 group-hover:scale-110 transition-transform">
                                    <feature.icon className="h-6 w-6 text-blue-600" />
                                </div>
                                <h3 className="font-bold text-base mb-2">{feature.title}</h3>
                                <p className="text-sm text-muted-foreground leading-relaxed">{feature.desc}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* ═══ Video Placeholder ═══ */}
            <section className="py-20">
                <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-12">
                        <h2 className="text-3xl font-extrabold mb-4">Watch a Quick Overview</h2>
                        <p className="text-muted-foreground text-lg">Get a 2-minute sneak peek of the CampusOrbit platform.</p>
                    </div>

                    <div className="relative group cursor-pointer">
                        <div className="aspect-video bg-gradient-to-br from-slate-100 to-slate-50 rounded-3xl border border-slate-200 flex items-center justify-center shadow-sm hover:shadow-xl transition-shadow overflow-hidden">
                            {/* Background pattern */}
                            <div className="absolute inset-0 opacity-[0.03]" style={{ backgroundImage: 'linear-gradient(#000 1px, transparent 1px), linear-gradient(90deg, #000 1px, transparent 1px)', backgroundSize: '40px 40px' }} />

                            <div className="relative text-center">
                                <div className="inline-flex h-20 w-20 rounded-full bg-gradient-to-br from-blue-600 to-indigo-600 items-center justify-center shadow-xl mb-4 group-hover:scale-110 transition-transform">
                                    <Play className="h-8 w-8 text-white ml-1" />
                                </div>
                                <p className="text-sm text-slate-400 italic">
                                    [Placeholder: Product overview video — 2 min walkthrough of CampusOrbit platform]
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* ═══ CTA ═══ */}
            <section className="py-20 bg-slate-50">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="relative rounded-3xl overflow-hidden">
                        <div className="absolute inset-0 bg-gradient-to-br from-blue-600 via-indigo-600 to-violet-700" />
                        <div className="absolute inset-0 opacity-20" style={{ backgroundImage: 'radial-gradient(circle at 30% 40%, rgba(255,255,255,0.2) 0%, transparent 50%)' }} />
                        <div className="relative p-10 sm:p-16 text-center text-white">
                            <GraduationCap className="h-12 w-12 mx-auto mb-4 opacity-80" />
                            <h2 className="text-3xl sm:text-4xl font-extrabold mb-4">
                                Ready to Get Started?
                            </h2>
                            <p className="text-blue-100 mb-8 max-w-xl mx-auto text-lg">
                                Start your 14-day free trial today. No credit card required.
                            </p>
                            <div className="flex gap-4 justify-center flex-wrap">
                                <Link href="/dashboard">
                                    <Button size="lg" className="bg-white text-blue-700 hover:bg-blue-50 shadow-xl gap-2 font-bold text-base px-8">
                                        Start Free Trial <ArrowRight className="h-4 w-4" />
                                    </Button>
                                </Link>
                                <Link href="/contact">
                                    <Button size="lg" variant="outline" className="text-black border-white/40 hover:bg-white/10 hover:text-white text-base px-8">
                                        Talk to Sales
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
