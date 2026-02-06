'use client'

import Link from 'next/link'
import { GraduationCap, Mail, Phone, MapPin } from 'lucide-react'

const footerSections = [
    {
        title: 'Product',
        links: [
            { label: 'ERP Module', href: '/erp' },
            { label: 'LMS Module', href: '/lms' },
            { label: 'CRM Module', href: '/crm' },
            { label: 'Pricing', href: '/pricing' },
            { label: 'Visit Demo', href: '/demo' },
        ],
    },
    {
        title: 'Company',
        links: [
            { label: 'About Us', href: '/about' },
            { label: 'Contact', href: '/contact' },
            { label: 'Careers', href: '#' },
            { label: 'Blog', href: '#' },
        ],
    },
    {
        title: 'Resources',
        links: [
            { label: 'Documentation', href: '#' },
            { label: 'API Reference', href: '#' },
            { label: 'Help Center', href: '#' },
            { label: 'Status', href: '#' },
        ],
    },
]

export function Footer() {
    return (
        <footer className="bg-slate-900 text-slate-300">
            {/* Main footer */}
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
                <div className="grid grid-cols-2 md:grid-cols-5 gap-10">
                    {/* Brand column */}
                    <div className="col-span-2">
                        <div className="flex items-center gap-2.5 mb-4">
                            <div className="h-9 w-9 rounded-xl bg-gradient-to-br from-blue-500 to-indigo-500 flex items-center justify-center">
                                <GraduationCap className="h-5 w-5 text-white" />
                            </div>
                            <span className="font-bold text-xl text-white tracking-tight">CampusOrbit</span>
                        </div>
                        <p className="text-sm text-slate-400 leading-relaxed mb-6 max-w-xs">
                            The complete education management ecosystem. ERP, LMS, and CRM — unified in one powerful platform.
                        </p>
                        <div className="space-y-3 text-sm">
                            <div className="flex items-center gap-2.5">
                                <Mail className="h-4 w-4 text-blue-400 flex-shrink-0" />
                                <span>hello@campusorbit.com</span>
                            </div>
                            <div className="flex items-center gap-2.5">
                                <Phone className="h-4 w-4 text-blue-400 flex-shrink-0" />
                                <span>+91 98765 43210</span>
                            </div>
                            <div className="flex items-center gap-2.5">
                                <MapPin className="h-4 w-4 text-blue-400 flex-shrink-0" />
                                <span>Bengaluru, India</span>
                            </div>
                        </div>
                    </div>

                    {/* Link columns */}
                    {footerSections.map((section) => (
                        <div key={section.title}>
                            <h3 className="font-semibold text-white text-sm mb-4 uppercase tracking-wider">
                                {section.title}
                            </h3>
                            <ul className="space-y-2.5">
                                {section.links.map((link) => (
                                    <li key={link.label}>
                                        <Link
                                            href={link.href}
                                            className="text-sm text-slate-400 hover:text-white transition-colors"
                                        >
                                            {link.label}
                                        </Link>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    ))}
                </div>
            </div>

            {/* Bottom bar */}
            <div className="border-t border-slate-800">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 flex flex-col sm:flex-row items-center justify-between gap-4">
                    <p className="text-xs text-slate-500">
                        &copy; 2026 CampusOrbit. All rights reserved.
                    </p>
                    <div className="flex items-center gap-6 text-xs text-slate-500">
                        <Link href="#" className="hover:text-white transition-colors">Privacy Policy</Link>
                        <Link href="#" className="hover:text-white transition-colors">Terms of Service</Link>
                        <Link href="#" className="hover:text-white transition-colors">Cookie Policy</Link>
                    </div>
                </div>
            </div>
        </footer>
    )
}
