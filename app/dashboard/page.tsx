'use client'

import { DashboardLayout } from '@/components/dashboard-layout'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { useAuth } from '@/lib/auth-context'
import { getDashboardStats, getNotifications } from '@/lib/api'
import { useEffect, useState } from 'react'
import {
  BarChart3,
  TrendingUp,
  Users,
  BookOpen,
  AlertCircle,
  Calendar,
  FileText,
  MessageSquare,
  Clock,
  CheckCircle,
} from 'lucide-react'

export default function DashboardPage() {
  const { user, isLoading } = useAuth()
  const [stats, setStats] = useState<any>(null)
  const [notifications, setNotifications] = useState<any[]>([])

  useEffect(() => {
    if (!user) return
    getDashboardStats().then(setStats).catch(console.error)
    getNotifications().then(setNotifications).catch(console.error)
  }, [user])

  const getWelcomeMessage = () => {
    const hour = new Date().getHours()
    if (hour < 12) return 'Good Morning'
    if (hour < 18) return 'Good Afternoon'
    return 'Good Evening'
  }

  if (isLoading) {
    return (
      <DashboardLayout currentPage="/dashboard">
        <div className="p-6 sm:p-8 flex items-center justify-center min-h-[50vh]">
          <p className="text-muted-foreground">Loading...</p>
        </div>
      </DashboardLayout>
    )
  }

  const renderRoleSpecificContent = () => {
    switch (user?.role) {
      case 'admin':
        return <AdminDashboard stats={stats} />
      case 'teacher':
        return <TeacherDashboard />
      case 'student':
        return <StudentDashboard />
      case 'parent':
        return <ParentDashboard />
      case 'finance_officer':
        return <FinanceDashboard stats={stats} />
      case 'employee':
        return <EmployeeDashboard />
      default:
        return <AdminDashboard stats={stats} />
    }
  }

  return (
    <DashboardLayout currentPage="/dashboard">
      <div className="p-6 sm:p-8">
        {/* Welcome Section */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold">{getWelcomeMessage()}, {user?.name}! 👋</h1>
          <p className="text-muted-foreground mt-2">Here's your personalized dashboard</p>
        </div>

        {/* Quick Stats */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium text-muted-foreground">Total Users</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stats?.total_users?.toLocaleString() ?? '—'}</div>
              <p className="text-xs text-green-600">+12% from last month</p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium text-muted-foreground">Active Courses</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stats?.active_courses ?? '—'}</div>
              <p className="text-xs text-blue-600">3 starting soon</p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium text-muted-foreground">Avg Attendance</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stats?.avg_attendance ?? '—'}%</div>
              <p className="text-xs text-green-600">Excellent performance</p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium text-muted-foreground">Pending Tasks</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stats?.pending_tasks ?? '—'}</div>
              <p className="text-xs text-orange-600">3 due today</p>
            </CardContent>
          </Card>
        </div>

        {/* Role-Specific Content */}
        {renderRoleSpecificContent()}

        {/* Recent Notifications */}
        <Card className="mt-8">
          <CardHeader>
            <CardTitle className="text-lg">Recent Notifications</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {notifications.length === 0 && (
                <p className="text-sm text-muted-foreground">No notifications</p>
              )}
              {notifications.slice(0, 4).map((notif) => (
                <div key={notif.id} className="flex items-start gap-4 pb-4 border-b last:border-b-0">
                  <div className="mt-1">
                    {notif.type === 'fee' && <AlertCircle className="h-5 w-5 text-orange-500" />}
                    {notif.type === 'assignment' && <FileText className="h-5 w-5 text-blue-500" />}
                    {notif.type === 'news' && <MessageSquare className="h-5 w-5 text-green-500" />}
                    {notif.type === 'exam' && <Calendar className="h-5 w-5 text-red-500" />}
                  </div>
                  <div className="flex-1">
                    <p className="text-sm font-medium">{notif.message}</p>
                    <p className="text-xs text-muted-foreground">{notif.created_at ? new Date(notif.created_at).toLocaleDateString() : ''}</p>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  )
}

function AdminDashboard({ stats }: { stats: any }) {
  return (
    <div className="space-y-8">
      {/* Key Metrics */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        <Card>
          <CardHeader>
            <div className="flex items-center justify-between">
              <CardTitle className="text-sm font-medium">Fee Collection</CardTitle>
              <TrendingUp className="h-5 w-5 text-primary" />
            </div>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold">₹{stats ? (stats.total_collected / 100000).toFixed(1) : '—'}L</div>
            <p className="text-xs text-muted-foreground mt-2">Collection rate: {stats?.collection_rate ?? '—'}%</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <div className="flex items-center justify-between">
              <CardTitle className="text-sm font-medium">Pending Fees</CardTitle>
              <AlertCircle className="h-5 w-5 text-orange-500" />
            </div>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold">₹{stats ? (stats.total_pending / 100000).toFixed(1) : '—'}L</div>
            <p className="text-xs text-muted-foreground mt-2">Follow-up required</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <div className="flex items-center justify-between">
              <CardTitle className="text-sm font-medium">Online Transactions</CardTitle>
              <BarChart3 className="h-5 w-5 text-green-500" />
            </div>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold">{stats?.online_percentage?.toFixed(0) ?? '—'}%</div>
            <p className="text-xs text-muted-foreground mt-2">Of total collections</p>
          </CardContent>
        </Card>
      </div>

      {/* Action Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        <Card className="border-primary/30 hover:border-primary transition-colors cursor-pointer">
          <CardHeader>
            <CardTitle className="text-lg flex items-center gap-2">
              <BarChart3 className="h-5 w-5" />
              Financial Hub
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-muted-foreground mb-4">Manage fees, payments, and financial KPIs</p>
            <Button size="sm">View Hub</Button>
          </CardContent>
        </Card>
        <Card className="border-primary/30 hover:border-primary transition-colors cursor-pointer">
          <CardHeader>
            <CardTitle className="text-lg flex items-center gap-2">
              <Users className="h-5 w-5" />
              Lead Pipeline
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-muted-foreground mb-4">Track and manage admission inquiries</p>
            <Button size="sm">View Leads</Button>
          </CardContent>
        </Card>
        <Card className="border-primary/30 hover:border-primary transition-colors cursor-pointer">
          <CardHeader>
            <CardTitle className="text-lg flex items-center gap-2">
              <BookOpen className="h-5 w-5" />
              Learning Center
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-muted-foreground mb-4">Monitor courses and student engagement</p>
            <Button size="sm">View Center</Button>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}

function TeacherDashboard() {
  return (
    <div className="space-y-8">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle className="text-sm font-medium">Classes Today</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold">3</div>
            <p className="text-xs text-muted-foreground mt-2">Next class at 10:00 AM</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle className="text-sm font-medium">Pending Evaluations</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold">24</div>
            <p className="text-xs text-muted-foreground mt-2">From 2 courses</p>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Quick Actions</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
            <Button variant="outline" className="h-auto py-3 flex flex-col items-center gap-2">
              <FileText className="h-5 w-5" />
              Mark Attendance
            </Button>
            <Button variant="outline" className="h-auto py-3 flex flex-col items-center gap-2">
              <BookOpen className="h-5 w-5" />
              Add Assignment
            </Button>
            <Button variant="outline" className="h-auto py-3 flex flex-col items-center gap-2">
              <BarChart3 className="h-5 w-5" />
              View Grades
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}

function StudentDashboard() {
  return (
    <div className="space-y-8">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle className="text-sm font-medium">CGPA</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold">8.45</div>
            <p className="text-xs text-green-600 mt-2">Grade: A</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle className="text-sm font-medium">Attendance</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold">92%</div>
            <p className="text-xs text-muted-foreground mt-2">Good standing</p>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Upcoming Assignments</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {[
              { title: 'Binary Search Tree Implementation', due: '2 days', course: 'DSA' },
              { title: 'SQL Query Optimization', due: '3 days', course: 'DBMS' },
            ].map((assign, idx) => (
              <div key={idx} className="flex items-center gap-3 p-3 bg-muted rounded-lg">
                <Clock className="h-5 w-5 text-orange-500" />
                <div className="flex-1">
                  <p className="text-sm font-medium">{assign.title}</p>
                  <p className="text-xs text-muted-foreground">{assign.course} • Due in {assign.due}</p>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}

function ParentDashboard() {
  return (
    <div className="space-y-8">
      <Card>
        <CardHeader>
          <CardTitle>Child's Progress</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <div className="flex items-center justify-between p-3 bg-muted rounded-lg">
              <div>
                <p className="font-medium">Overall GPA</p>
                <p className="text-sm text-muted-foreground">All courses</p>
              </div>
              <div className="text-2xl font-bold">8.45</div>
            </div>
            <div className="flex items-center justify-between p-3 bg-muted rounded-lg">
              <div>
                <p className="font-medium">Attendance</p>
                <p className="text-sm text-muted-foreground">Current semester</p>
              </div>
              <div className="text-2xl font-bold">92%</div>
            </div>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Fee Status</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-sm">Annual Fee</span>
              <span className="font-medium text-green-600">
                <CheckCircle className="h-4 w-4 inline mr-1" />
                Paid
              </span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm">Monthly Charges</span>
              <span className="font-medium text-orange-600">Pending</span>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}

function FinanceDashboard({ stats }: { stats: any }) {
  return (
    <div className="space-y-8">
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
        <Card>
          <CardHeader>
            <CardTitle className="text-sm font-medium">Total Collected</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold">₹{stats ? (stats.total_collected / 1000000).toFixed(1) : '—'}M</div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle className="text-sm font-medium">Pending Amount</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold">₹{stats ? (stats.total_pending / 100000).toFixed(1) : '—'}L</div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle className="text-sm font-medium">Collection Rate</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold">{stats?.collection_rate ?? '—'}%</div>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Payment Gateway Status</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {[
              { name: 'Razorpay', success: '99.2%', active: true },
              { name: 'PayU', success: '98.8%', active: true },
              { name: 'Bank Transfer', success: '100%', active: true },
            ].map((gateway, idx) => (
              <div key={idx} className="flex items-center justify-between p-3 bg-muted rounded-lg">
                <div className="flex items-center gap-3">
                  <div className={`h-2 w-2 rounded-full ${gateway.active ? 'bg-green-500' : 'bg-red-500'}`} />
                  <span className="text-sm font-medium">{gateway.name}</span>
                </div>
                <span className="text-sm">{gateway.success} success rate</span>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}

function EmployeeDashboard() {
  return (
    <div className="space-y-8">
      <Card>
        <CardHeader>
          <CardTitle>Quick Links</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
            <Button variant="outline" className="h-auto py-3 flex flex-col items-center gap-2">
              <Users className="h-5 w-5" />
              Student Records
            </Button>
            <Button variant="outline" className="h-auto py-3 flex flex-col items-center gap-2">
              <FileText className="h-5 w-5" />
              Documents
            </Button>
            <Button variant="outline" className="h-auto py-3 flex flex-col items-center gap-2">
              <MessageSquare className="h-5 w-5" />
              Inquiries
            </Button>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Today's Tasks</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {['Process 5 admissions', 'Follow up on 3 leads', 'Prepare campus tour'].map((task, idx) => (
              <div key={idx} className="flex items-center gap-3 p-3 bg-muted rounded-lg">
                <input type="checkbox" className="rounded" />
                <p className="text-sm">{task}</p>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
