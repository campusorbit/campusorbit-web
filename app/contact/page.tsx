'use client'

import { useState } from 'react'
import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { Navbar } from '@/components/navbar'
import { Footer } from '@/components/footer'
import {
    Mail,
    Phone,
    MapPin,
    Clock,
    Send,
    MessageCircle,
    Headphones,
    ArrowRight,
    Sparkles,
    CheckCircle2,
} from 'lucide-react'

const contactMethods = [
    {
        icon: Mail,
        title: 'Email Us',
        desc: 'Send us an email and we\'ll respond within 24 hours.',
        value: 'hello@campusorbit.com',
        gradient: 'from-blue-500 to-indigo-500',
        bg: 'bg-blue-50',
    },
    {
        icon: Phone,
        title: 'Call Us',
        desc: 'Speak directly with our team during business hours.',
        value: '+91 98765 43210',
        gradient: 'from-emerald-500 to-teal-500',
        bg: 'bg-emerald-50',
    },
    {
        icon: MessageCircle,
        title: 'Live Chat',
        desc: 'Chat with our support team in real-time.',
        value: 'Available 9 AM - 7 PM IST',
        gradient: 'from-violet-500 to-purple-500',
        bg: 'bg-violet-50',
    },
    {
        icon: Headphones,
        title: 'Support Center',
        desc: 'Browse our help articles and documentation.',
        value: 'help.campusorbit.com',
        gradient: 'from-rose-500 to-pink-500',
        bg: 'bg-rose-50',
    },
]

const offices = [
    {
        city: 'Bengaluru',
        address: '4th Floor, Prestige Tech Park, Marathon Rd, Bengaluru, Karnataka 560103',
        type: 'Headquarters',
    },
    {
        city: 'Delhi NCR',
        address: '2nd Floor, Connaught Place, Block A, New Delhi, Delhi 110001',
        type: 'Regional Office',
    },
    {
        city: 'Mumbai',
        address: 'Level 3, Bandra Kurla Complex, Mumbai, Maharashtra 400051',
        type: 'Regional Office',
    },
]

export default function ContactPage() {
    const [submitted, setSubmitted] = useState(false)

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault()
        setSubmitted(true)
        setTimeout(() => setSubmitted(false), 4000)
    }

    return (
        <div className="min-h-screen bg-white">
            <Navbar />

            {/* ═══ Hero ═══ */}
            <section className="relative overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-br from-blue-600 via-indigo-600 to-violet-700" />
                <div className="absolute inset-0 opacity-20" style={{ backgroundImage: 'radial-gradient(circle at 20% 50%, rgba(255,255,255,0.2) 0%, transparent 50%), radial-gradient(circle at 80% 30%, rgba(255,255,255,0.15) 0%, transparent 50%)' }} />
                <div className="absolute inset-0 opacity-[0.04]" style={{ backgroundImage: 'linear-gradient(rgba(255,255,255,1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,1) 1px, transparent 1px)', backgroundSize: '60px 60px' }} />

                <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 text-center text-white">
                    <div className="inline-flex items-center gap-2 bg-white/15 backdrop-blur-sm rounded-full px-4 py-1.5 text-sm font-medium mb-6 border border-white/20">
                        <Sparkles className="h-4 w-4" />
                        Get in Touch
                    </div>
                    <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight mb-4">
                        We&apos;d Love to <span className="text-yellow-300">Hear From You</span>
                    </h1>
                    <p className="text-lg text-blue-100 max-w-2xl mx-auto">
                        Have questions about CampusOrbit? Ready to get started? Our team is here to help.
                    </p>
                </div>
                <div className="absolute bottom-0 left-0 right-0">
                    <svg viewBox="0 0 1440 60" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full"><path d="M0 60V30C240 5 480 0 720 15C960 30 1200 50 1440 30V60H0Z" fill="white" /></svg>
                </div>
            </section>

            {/* ═══ Contact Methods ═══ */}
            <section className="py-16 -mt-4">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
                        {contactMethods.map((method, idx) => (
                            <div
                                key={idx}
                                className="group bg-white rounded-2xl border border-slate-200 p-6 hover:shadow-xl hover:border-blue-200 transition-all duration-300 text-center"
                            >
                                <div className={`inline-flex h-12 w-12 rounded-xl ${method.bg} items-center justify-center mb-4 group-hover:scale-110 transition-transform`}>
                                    <method.icon className="h-6 w-6 text-slate-700" />
                                </div>
                                <h3 className="font-bold text-base mb-1">{method.title}</h3>
                                <p className="text-sm text-muted-foreground mb-3">{method.desc}</p>
                                <p className="text-sm font-semibold text-blue-600">{method.value}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* ═══ Contact Form + Map ═══ */}
            <section className="py-20 bg-slate-50">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="grid lg:grid-cols-2 gap-12">
                        {/* Form */}
                        <div className="bg-white rounded-3xl border border-slate-200 p-8 sm:p-10 shadow-sm">
                            <h2 className="text-2xl font-extrabold mb-2">Send Us a Message</h2>
                            <p className="text-muted-foreground mb-8">Fill out the form and our team will get back to you within 24 hours.</p>

                            {submitted ? (
                                <div className="text-center py-16 animate-fade-in-up">
                                    <CheckCircle2 className="h-16 w-16 text-emerald-500 mx-auto mb-4" />
                                    <h3 className="text-xl font-bold mb-2">Message Sent!</h3>
                                    <p className="text-muted-foreground">Thank you for reaching out. We&apos;ll get back to you shortly.</p>
                                </div>
                            ) : (
                                <form onSubmit={handleSubmit} className="space-y-5">
                                    <div className="grid sm:grid-cols-2 gap-5">
                                        <div>
                                            <label className="block text-sm font-medium mb-2">Full Name</label>
                                            <input
                                                type="text"
                                                required
                                                placeholder="John Doe"
                                                className="w-full rounded-xl border border-slate-200 px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-shadow bg-white"
                                            />
                                        </div>
                                        <div>
                                            <label className="block text-sm font-medium mb-2">Email Address</label>
                                            <input
                                                type="email"
                                                required
                                                placeholder="john@school.edu"
                                                className="w-full rounded-xl border border-slate-200 px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-shadow bg-white"
                                            />
                                        </div>
                                    </div>
                                    <div className="grid sm:grid-cols-2 gap-5">
                                        <div>
                                            <label className="block text-sm font-medium mb-2">Institution Name</label>
                                            <input
                                                type="text"
                                                placeholder="Delhi Public School"
                                                className="w-full rounded-xl border border-slate-200 px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-shadow bg-white"
                                            />
                                        </div>
                                        <div>
                                            <label className="block text-sm font-medium mb-2">Phone Number</label>
                                            <input
                                                type="tel"
                                                placeholder="+91 98765 43210"
                                                className="w-full rounded-xl border border-slate-200 px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-shadow bg-white"
                                            />
                                        </div>
                                    </div>
                                    <div>
                                        <label className="block text-sm font-medium mb-2">Subject</label>
                                        <select className="w-full rounded-xl border border-slate-200 px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-shadow bg-white text-muted-foreground">
                                            <option value="">Select a topic</option>
                                            <option value="demo">Request a Demo</option>
                                            <option value="pricing">Pricing Inquiry</option>
                                            <option value="support">Technical Support</option>
                                            <option value="partnership">Partnership</option>
                                            <option value="other">Other</option>
                                        </select>
                                    </div>
                                    <div>
                                        <label className="block text-sm font-medium mb-2">Message</label>
                                        <textarea
                                            required
                                            rows={4}
                                            placeholder="Tell us how we can help..."
                                            className="w-full rounded-xl border border-slate-200 px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-shadow bg-white resize-none"
                                        />
                                    </div>
                                    <Button
                                        type="submit"
                                        size="lg"
                                        className="w-full bg-gradient-to-r from-blue-600 to-indigo-600 text-white border-0 shadow-md hover:opacity-90 gap-2 text-base"
                                    >
                                        Send Message
                                        <Send className="h-4 w-4" />
                                    </Button>
                                </form>
                            )}
                        </div>

                        {/* Map & Offices */}
                        <div className="space-y-8">
                            {/* Map placeholder */}
                            <div className="bg-white rounded-3xl border border-slate-200 shadow-sm overflow-hidden">
                                <div className="aspect-[4/3] bg-slate-100 flex items-center justify-center border-b border-slate-200">
                                    <div className="text-center p-8">
                                        <MapPin className="h-16 w-16 text-slate-300 mx-auto mb-4" />
                                        <p className="text-sm text-slate-400 italic">
                                            [Placeholder: Embedded Google Maps showing CampusOrbit office locations across India]
                                        </p>
                                    </div>
                                </div>
                                <div className="p-6">
                                    <div className="flex items-center gap-2 mb-2">
                                        <Clock className="h-4 w-4 text-blue-600" />
                                        <span className="text-sm font-medium">Business Hours</span>
                                    </div>
                                    <p className="text-sm text-muted-foreground">Monday - Friday: 9:00 AM - 7:00 PM IST</p>
                                    <p className="text-sm text-muted-foreground">Saturday: 10:00 AM - 2:00 PM IST</p>
                                </div>
                            </div>

                            {/* Office Locations */}
                            <div className="space-y-4">
                                <h3 className="text-lg font-bold">Our Offices</h3>
                                {offices.map((office, idx) => (
                                    <div key={idx} className="bg-white rounded-2xl border border-slate-200 p-5 hover:shadow-md transition-shadow">
                                        <div className="flex items-start gap-3">
                                            <div className="h-10 w-10 rounded-xl bg-blue-50 flex items-center justify-center flex-shrink-0">
                                                <MapPin className="h-5 w-5 text-blue-600" />
                                            </div>
                                            <div>
                                                <div className="flex items-center gap-2 mb-1">
                                                    <h4 className="font-bold text-sm">{office.city}</h4>
                                                    <span className="text-xs bg-blue-50 text-blue-700 px-2 py-0.5 rounded-full font-medium">{office.type}</span>
                                                </div>
                                                <p className="text-sm text-muted-foreground">{office.address}</p>
                                            </div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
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
                            <h2 className="text-3xl sm:text-4xl font-extrabold mb-4">Prefer a Quick Call?</h2>
                            <p className="text-blue-100 mb-8 max-w-xl mx-auto text-lg">
                                Schedule a 15-minute call with our team to discuss your institution&apos;s needs.
                            </p>
                            <div className="flex gap-4 justify-center flex-wrap">
                                <Link href="/demo">
                                    <Button size="lg" className="bg-white text-blue-700 hover:bg-blue-50 shadow-xl gap-2 font-bold text-base px-8">
                                        Schedule Call <ArrowRight className="h-4 w-4" />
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
