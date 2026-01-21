'use client'

import React, { useState } from 'react'
import Link from 'next/link'
import { useAuth } from '@/lib/auth-context'
import { cn } from '@/lib/utils'
import { Button } from '@/components/ui/button'
import { Avatar, AvatarImage, AvatarFallback } from '@/components/ui/avatar'
import {
  Menu,
  X,
  Home,
  BarChart3,
  Users,
  BookOpen,
  Zap,
  Settings,
  LogOut,
  Bell,
  GraduationCap,
  Briefcase,
  TrendingUp,
  MapPin,
  FileText,
  ShoppingCart,
  DollarSign,
  Calendar,
} from 'lucide-react'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
  DropdownMenuLabel,
} from '@/components/ui/dropdown-menu'

interface DashboardLayoutProps {
  children: React.ReactNode
  currentPage?: string
}

const navigationItems = [
  {
    label: 'Home',
    href: '/dashboard',
    icon: Home,
    roles: ['admin', 'teacher', 'student', 'parent', 'finance_officer', 'employee'],
  },
  {
    label: 'ERP',
    href: '#',
    icon: BarChart3,
    roles: ['admin', 'finance_officer', 'employee'],
    submenu: [
      { label: 'Financial Hub', href: '/erp/finance' },
      { label: 'Operations', href: '/erp/operations' },
      { label: 'Inventory', href: '/erp/inventory' },
    ],
  },
  {
    label: 'Learning',
    href: '#',
    icon: BookOpen,
    roles: ['admin', 'teacher', 'student'],
    submenu: [
      { label: 'Courses', href: '/lms/courses' },
      { label: 'Assignments', href: '/lms/assignments' },
      { label: 'Study Materials', href: '/lms/materials' },
      { label: 'Assessments', href: '/lms/assessments' },
      { label: 'Report Cards', href: '/lms/reports' },
      { label: 'AI Tools', href: '/lms/ai-tools' },
    ],
  },
  {
    label: 'Admissions',
    href: '#',
    icon: Users,
    roles: ['admin', 'employee'],
    submenu: [
      { label: 'Lead Pipeline', href: '/crm/leads' },
      { label: 'Inquiries', href: '/crm/inquiries' },
    ],
  },
  {
    label: 'Campus',
    href: '#',
    icon: Calendar,
    roles: ['admin', 'teacher', 'student', 'parent', 'employee'],
    submenu: [
      { label: 'News & Events', href: '/campus/news' },
      { label: 'Directory', href: '/campus/directory' },
    ],
  },
  {
    label: 'Marketplace',
    href: '/marketplace',
    icon: ShoppingCart,
    roles: ['admin'],
  },
  {
    label: 'Pricing',
    href: '/pricing',
    icon: DollarSign,
    roles: ['admin', 'parent'],
  },
]

const roleLabels: Record<string, string> = {
  admin: 'Administrator',
  teacher: 'Faculty',
  student: 'Student',
  parent: 'Parent',
  finance_officer: 'Finance Officer',
  employee: 'Employee',
}

export function DashboardLayout({ children, currentPage }: DashboardLayoutProps) {
  const { user, logout, switchRole } = useAuth()
  const [sidebarOpen, setSidebarOpen] = useState(true)
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  const visibleNav = navigationItems.filter((item) => item.roles.includes(user?.role || 'student'))

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="sticky top-0 z-40 border-b border-border bg-card">
        <div className="flex h-16 items-center justify-between px-4 sm:px-6">
          <div className="flex items-center gap-3">
            <button
              onClick={() => setSidebarOpen(!sidebarOpen)}
              className="hidden rounded-lg p-2 hover:bg-accent lg:block"
            >
              {sidebarOpen ? <Menu className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="rounded-lg p-2 hover:bg-accent lg:hidden"
            >
              {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
            <Link href="/dashboard" className="flex items-center gap-2 font-bold text-lg">
              <Zap className="h-6 w-6 text-primary" />
              <span>Studybase Pro</span>
            </Link>
          </div>

          <div className="flex items-center gap-4">
            <button className="rounded-full p-2 hover:bg-accent relative">
              <Bell className="h-5 w-5" />
              <span className="absolute top-1 right-1 h-2 w-2 bg-red-500 rounded-full" />
            </button>

            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <button className="flex items-center gap-2 rounded-lg p-1 hover:bg-accent">
                  <Avatar className="h-8 w-8">
                    <AvatarImage src="" />
                    <AvatarFallback>{user?.avatar}</AvatarFallback>
                  </Avatar>
                  <div className="hidden text-left sm:block">
                    <div className="text-sm font-medium">{user?.name}</div>
                    <div className="text-xs text-muted-foreground">{roleLabels[user?.role || 'student']}</div>
                  </div>
                </button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="w-56">
                <DropdownMenuLabel>Switch Role</DropdownMenuLabel>
                <DropdownMenuSeparator />
                {(['admin', 'teacher', 'student', 'parent', 'finance_officer', 'employee'] as const).map((role) => (
                  <DropdownMenuItem key={role} onClick={() => switchRole(role)}>
                    {roleLabels[role]}
                    {user?.role === role && ' ✓'}
                  </DropdownMenuItem>
                ))}
                <DropdownMenuSeparator />
                <DropdownMenuItem asChild>
                  <Link href="/profile">Profile Settings</Link>
                </DropdownMenuItem>
                <DropdownMenuSeparator />
                <DropdownMenuItem onClick={logout} className="text-destructive">
                  <LogOut className="h-4 w-4 mr-2" />
                  Logout
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        </div>
      </header>

      <div className="flex">
        {/* Sidebar - Desktop */}
        <aside
          className={cn(
            'hidden border-r border-border bg-sidebar transition-all duration-300 lg:block',
            sidebarOpen ? 'w-64' : 'w-20'
          )}
        >
          <nav className="space-y-2 p-4">
            {visibleNav.map((item) => (
              <div key={item.label}>
                {item.submenu ? (
                  <details className="group">
                    <summary className="flex cursor-pointer items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium hover:bg-sidebar-accent transition-colors">
                      <item.icon className="h-5 w-5 flex-shrink-0" />
                      {sidebarOpen && <span>{item.label}</span>}
                    </summary>
                    {sidebarOpen && (
                      <div className="ml-2 space-y-1 border-l border-sidebar-border pl-4">
                        {item.submenu.map((sub) => (
                          <Link
                            key={sub.href}
                            href={sub.href}
                            className={cn(
                              'block rounded-lg px-3 py-2 text-sm hover:bg-sidebar-accent transition-colors',
                              currentPage === sub.href && 'bg-sidebar-primary text-sidebar-primary-foreground'
                            )}
                          >
                            {sub.label}
                          </Link>
                        ))}
                      </div>
                    )}
                  </details>
                ) : (
                  <Link
                    href={item.href}
                    className={cn(
                      'flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium hover:bg-sidebar-accent transition-colors',
                      currentPage === item.href && 'bg-sidebar-primary text-sidebar-primary-foreground'
                    )}
                  >
                    <item.icon className="h-5 w-5 flex-shrink-0" />
                    {sidebarOpen && <span>{item.label}</span>}
                  </Link>
                )}
              </div>
            ))}
          </nav>
        </aside>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <aside className="absolute left-0 top-16 z-30 w-64 border-r border-border bg-sidebar p-4 lg:hidden">
            <nav className="space-y-2">
              {visibleNav.map((item) => (
                <div key={item.label}>
                  {item.submenu ? (
                    <details className="group">
                      <summary className="flex cursor-pointer items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium hover:bg-sidebar-accent">
                        <item.icon className="h-5 w-5" />
                        {item.label}
                      </summary>
                      <div className="ml-2 space-y-1 border-l border-sidebar-border pl-4">
                        {item.submenu.map((sub) => (
                          <Link
                            key={sub.href}
                            href={sub.href}
                            onClick={() => setMobileMenuOpen(false)}
                            className="block rounded-lg px-3 py-2 text-sm hover:bg-sidebar-accent"
                          >
                            {sub.label}
                          </Link>
                        ))}
                      </div>
                    </details>
                  ) : (
                    <Link
                      href={item.href}
                      onClick={() => setMobileMenuOpen(false)}
                      className="flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium hover:bg-sidebar-accent"
                    >
                      <item.icon className="h-5 w-5" />
                      {item.label}
                    </Link>
                  )}
                </div>
              ))}
            </nav>
          </aside>
        )}

        {/* Main Content */}
        <main className="flex-1 overflow-auto">{children}</main>
      </div>
    </div>
  )
}
