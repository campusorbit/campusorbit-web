'use client'

import { DashboardLayout } from '@/components/dashboard-layout'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { getFinancialKPIs, getPaymentGateways, getFees, getFeeChartData } from '@/lib/api'
import { useEffect, useState } from 'react'
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
} from 'recharts'
import { TrendingUp, AlertCircle, CheckCircle, Clock } from 'lucide-react'

export default function FinancialHubPage() {
  const [kpis, setKpis] = useState<any>(null)
  const [gateways, setGateways] = useState<any[]>([])
  const [fees, setFees] = useState<any[]>([])
  const [chartData, setChartData] = useState<any[]>([])

  useEffect(() => {
    getFinancialKPIs().then(setKpis).catch(console.error)
    getPaymentGateways().then(setGateways).catch(console.error)
    getFees().then(setFees).catch(console.error)
    getFeeChartData().then(setChartData).catch(console.error)
  }, [])

  return (
    <DashboardLayout currentPage="/erp/finance">
      <div className="p-6 sm:p-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold">Financial Hub</h1>
          <p className="text-muted-foreground mt-2">Comprehensive fee management and financial analytics</p>
        </div>

        {/* KPI Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium text-muted-foreground flex items-center justify-between">
                <span>Total Collected</span>
                <TrendingUp className="h-4 w-4 text-green-500" />
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">₹{kpis ? (kpis.total_collected / 1000000).toFixed(1) : '—'}M</div>
              <p className="text-xs text-green-600 mt-2">+15% from last quarter</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium text-muted-foreground flex items-center justify-between">
                <span>Pending Fees</span>
                <Clock className="h-4 w-4 text-orange-500" />
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">₹{kpis ? (kpis.total_pending / 100000).toFixed(1) : '—'}L</div>
              <p className="text-xs text-orange-600 mt-2">{kpis ? Math.round((kpis.total_pending / (kpis.total_collected + kpis.total_pending)) * 100) : '—'}% of total</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium text-muted-foreground flex items-center justify-between">
                <span>Overdue Fees</span>
                <AlertCircle className="h-4 w-4 text-red-500" />
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">₹{kpis ? (kpis.total_overdue / 100000).toFixed(1) : '—'}L</div>
              <p className="text-xs text-red-600 mt-2">Requires immediate action</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium text-muted-foreground flex items-center justify-between">
                <span>Collection Rate</span>
                <CheckCircle className="h-4 w-4 text-blue-500" />
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{kpis?.collection_rate ?? '—'}%</div>
              <p className="text-xs text-blue-600 mt-2">Excellent performance</p>
            </CardContent>
          </Card>
        </div>

        {/* Tabs */}
        <Tabs defaultValue="overview" className="space-y-6">
          <TabsList className="grid w-full grid-cols-4 lg:w-auto">
            <TabsTrigger value="overview">Overview</TabsTrigger>
            <TabsTrigger value="gateways">Gateways</TabsTrigger>
            <TabsTrigger value="fees">Fees</TabsTrigger>
            <TabsTrigger value="reports">Reports</TabsTrigger>
          </TabsList>

          <TabsContent value="overview" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Fee Collection Trend</CardTitle>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <BarChart data={chartData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="month" />
                    <YAxis />
                    <Tooltip />
                    <Legend />
                    <Bar dataKey="online" stackId="a" fill="#4f46e5" name="Online Payments" />
                    <Bar dataKey="offline" stackId="a" fill="#7c3aed" name="Offline Payments" />
                    <Bar dataKey="pending" stackId="a" fill="#f97316" name="Pending" />
                  </BarChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>

            <div className="grid md:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle>Payment Mode Distribution</CardTitle>
                </CardHeader>
                <CardContent>
                  <ResponsiveContainer width="100%" height={250}>
                    <PieChart>
                      <Pie
                        data={kpis ? [
                          { name: 'Online', value: kpis.online_payments },
                          { name: 'Offline', value: kpis.offline_payments },
                        ] : []}
                        cx="50%"
                        cy="50%"
                        labelLine={false}
                        label={({ name, percent }) => `${name}: ${(percent * 100).toFixed(0)}%`}
                        outerRadius={80}
                        fill="#8884d8"
                        dataKey="value"
                      >
                        <Cell fill="#4f46e5" />
                        <Cell fill="#7c3aed" />
                      </Pie>
                      <Tooltip />
                    </PieChart>
                  </ResponsiveContainer>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Collection Summary</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex items-center justify-between p-3 bg-muted rounded-lg">
                    <div>
                      <p className="text-sm font-medium">Online Payments</p>
                      <p className="text-xs text-muted-foreground">Via Razorpay & PayU</p>
                    </div>
                    <div className="text-right">
                      <p className="font-bold">₹{kpis ? (kpis.online_payments / 100000).toFixed(1) : '—'}L</p>
                    </div>
                  </div>
                  <div className="flex items-center justify-between p-3 bg-muted rounded-lg">
                    <div>
                      <p className="text-sm font-medium">Offline Payments</p>
                      <p className="text-xs text-muted-foreground">Bank transfers & cheques</p>
                    </div>
                    <div className="text-right">
                      <p className="font-bold">₹{kpis ? (kpis.offline_payments / 100000).toFixed(1) : '—'}L</p>
                    </div>
                  </div>
                  <div className="flex items-center justify-between p-3 bg-muted rounded-lg">
                    <div>
                      <p className="text-sm font-medium">Avg Fee/Student</p>
                      <p className="text-xs text-muted-foreground">Per annum</p>
                    </div>
                    <div className="text-right">
                      <p className="font-bold">₹{kpis ? (kpis.average_fee_per_student / 1000).toFixed(0) : '—'}K</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="gateways" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Payment Gateway Status</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {gateways.map((gateway, idx) => (
                    <div key={idx} className="flex items-center justify-between p-4 border rounded-lg hover:bg-muted/50 transition-colors">
                      <div>
                        <h4 className="font-semibold">{gateway.name}</h4>
                        <p className="text-sm text-muted-foreground">{gateway.transactions} transactions</p>
                      </div>
                      <div className="text-right">
                        <div className="flex items-center gap-2">
                          <div className="h-3 w-3 bg-green-500 rounded-full" />
                          <span className="font-semibold">{gateway.success_rate}%</span>
                        </div>
                        <p className="text-xs text-muted-foreground">Success rate</p>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Add New Payment Gateway</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                  {['Stripe', 'CCAvenue', 'Instamojo', '2Checkout', 'PayPal', 'Google Pay'].map((name, idx) => (
                    <Button key={idx} variant="outline" className="h-auto py-3 flex flex-col items-center gap-2">
                      <span className="text-2xl">💳</span>
                      <span className="text-xs">{name}</span>
                    </Button>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="fees" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Fee Status Overview</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <div className="flex items-center justify-between p-4 bg-green-50 dark:bg-green-950/20 rounded-lg border border-green-200 dark:border-green-800">
                    <div>
                      <p className="font-semibold text-green-900 dark:text-green-100">Paid</p>
                      <p className="text-sm text-green-700 dark:text-green-200">Fees received</p>
                    </div>
                    <div className="text-right">
                      <p className="text-2xl font-bold text-green-600 dark:text-green-400">₹{kpis ? (kpis.total_collected / 1000000).toFixed(1) : '—'}M</p>
                    </div>
                  </div>
                  <div className="flex items-center justify-between p-4 bg-orange-50 dark:bg-orange-950/20 rounded-lg border border-orange-200 dark:border-orange-800">
                    <div>
                      <p className="font-semibold text-orange-900 dark:text-orange-100">Pending</p>
                      <p className="text-sm text-orange-700 dark:text-orange-200">Awaiting payment</p>
                    </div>
                    <div className="text-right">
                      <p className="text-2xl font-bold text-orange-600 dark:text-orange-400">₹{kpis ? (kpis.total_pending / 100000).toFixed(1) : '—'}L</p>
                    </div>
                  </div>
                  <div className="flex items-center justify-between p-4 bg-red-50 dark:bg-red-950/20 rounded-lg border border-red-200 dark:border-red-800">
                    <div>
                      <p className="font-semibold text-red-900 dark:text-red-100">Overdue</p>
                      <p className="text-sm text-red-700 dark:text-red-200">Requires action</p>
                    </div>
                    <div className="text-right">
                      <p className="text-2xl font-bold text-red-600 dark:text-red-400">₹{kpis ? (kpis.total_overdue / 100000).toFixed(1) : '—'}L</p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Recent Fee Transactions</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {fees.length === 0 && <p className="text-sm text-muted-foreground">No fee records</p>}
                  {fees.map((fee, idx) => (
                    <div key={idx} className="flex items-center justify-between p-3 border rounded-lg">
                      <div>
                        <p className="font-medium">Student {fee.student_id}</p>
                        <p className="text-sm text-muted-foreground">{fee.payment_mode === 'online' ? 'Online Payment' : 'Bank Transfer'}</p>
                      </div>
                      <div className="text-right">
                        <p className="font-bold">₹{fee.amount / 1000}K</p>
                        <p className={`text-xs ${fee.status === 'paid' ? 'text-green-600' : fee.status === 'pending' ? 'text-orange-600' : 'text-red-600'}`}>
                          {fee.status.charAt(0).toUpperCase() + fee.status.slice(1)}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="reports" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Financial Reports</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid md:grid-cols-2 gap-4">
                  {[
                    { name: 'Monthly Statement', icon: '📊' },
                    { name: 'Collection Summary', icon: '💰' },
                    { name: 'Defaulter List', icon: '⚠️' },
                    { name: 'Payment Analysis', icon: '📈' },
                  ].map((report, idx) => (
                    <Button
                      key={idx}
                      variant="outline"
                      className="h-auto py-6 flex flex-col items-center gap-3 hover:border-primary transition-colors"
                    >
                      <span className="text-3xl">{report.icon}</span>
                      <span className="font-medium">{report.name}</span>
                    </Button>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </DashboardLayout>
  )
}
