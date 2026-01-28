'use client'

import { DashboardLayout } from '@/components/dashboard-layout'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { getLeads } from '@/lib/api'
import { useEffect, useState } from 'react'
import { Users, TrendingUp, Mail, Phone, Calendar, QrCode, Plus, MessageSquare } from 'lucide-react'

export default function LeadsPipeline() {
  const [leads, setLeads] = useState<any[]>([])

  useEffect(() => {
    getLeads().then(setLeads).catch(console.error)
  }, [])

  const leadStatuses = {
    interested: leads.filter(l => l.status === 'interested').length,
    contacted: leads.filter(l => l.status === 'contacted').length,
    applied: leads.filter(l => l.status === 'applied').length,
  }

  return (
    <DashboardLayout currentPage="/crm/leads">
      <div className="p-6 sm:p-8">
        <div className="mb-8 flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold">Lead Pipeline</h1>
            <p className="text-muted-foreground mt-2">Manage admission inquiries and track conversions</p>
          </div>
          <Button className="gap-2">
            <Plus className="h-4 w-4" />
            Add Lead
          </Button>
        </div>

        {/* Pipeline Stats */}
        <div className="grid grid-cols-1 sm:grid-cols-4 gap-4 mb-8">
          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium text-muted-foreground">Total Leads</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{leads.length}</div>
              <p className="text-xs text-blue-600 mt-2">This month</p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium text-muted-foreground">Interested</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{leadStatuses.interested}</div>
              <p className="text-xs text-green-600 mt-2">Qualified leads</p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium text-muted-foreground">Contacted</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{leadStatuses.contacted}</div>
              <p className="text-xs text-blue-600 mt-2">Engaged</p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium text-muted-foreground">Applied</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{leadStatuses.applied}</div>
              <p className="text-xs text-purple-600 mt-2">Pending admission</p>
            </CardContent>
          </Card>
        </div>

        {/* Tabs */}
        <Tabs defaultValue="pipeline" className="space-y-6">
          <TabsList className="grid w-full grid-cols-3 lg:w-auto">
            <TabsTrigger value="pipeline">Pipeline View</TabsTrigger>
            <TabsTrigger value="sources">Sources</TabsTrigger>
            <TabsTrigger value="qr">QR Tracking</TabsTrigger>
          </TabsList>

          <TabsContent value="pipeline" className="space-y-6">
            {/* Kanban-style Pipeline */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {/* Interested */}
              <div className="space-y-4">
                <div className="bg-green-50 dark:bg-green-950/20 border border-green-200 dark:border-green-800 rounded-lg p-4">
                  <h3 className="font-bold text-green-900 dark:text-green-100 mb-2">🎯 Interested</h3>
                  <p className="text-sm text-green-700 dark:text-green-200">{leadStatuses.interested} leads</p>
                </div>
                {leads.filter(l => l.status === 'interested').map(lead => (
                  <Card key={lead.id} className="border-l-4 border-l-green-500 hover:shadow-md transition-shadow">
                    <CardContent className="pt-4">
                      <h4 className="font-semibold">{lead.name}</h4>
                      <div className="space-y-2 mt-2 text-sm text-muted-foreground">
                        <div className="flex items-center gap-2">
                          <Mail className="h-4 w-4" />
                          {lead.email}
                        </div>
                        <div className="flex items-center gap-2">
                          <Phone className="h-4 w-4" />
                          {lead.phone}
                        </div>
                        <div className="flex items-center gap-2">
                          <Calendar className="h-4 w-4" />
                          Added {lead.createdAt}
                        </div>
                      </div>
                      <div className="flex gap-2 mt-4">
                        <Button size="sm" variant="outline">Contact</Button>
                        <Button size="sm" variant="outline">Move</Button>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>

              {/* Contacted */}
              <div className="space-y-4">
                <div className="bg-blue-50 dark:bg-blue-950/20 border border-blue-200 dark:border-blue-800 rounded-lg p-4">
                  <h3 className="font-bold text-blue-900 dark:text-blue-100 mb-2">💬 Contacted</h3>
                  <p className="text-sm text-blue-700 dark:text-blue-200">{leadStatuses.contacted} leads</p>
                </div>
                {leads.filter(l => l.status === 'contacted').map(lead => (
                  <Card key={lead.id} className="border-l-4 border-l-blue-500 hover:shadow-md transition-shadow">
                    <CardContent className="pt-4">
                      <h4 className="font-semibold">{lead.name}</h4>
                      <div className="space-y-2 mt-2 text-sm text-muted-foreground">
                        <div className="flex items-center gap-2">
                          <Mail className="h-4 w-4" />
                          {lead.email}
                        </div>
                        <div className="flex items-center gap-2">
                          <Phone className="h-4 w-4" />
                          {lead.phone}
                        </div>
                        <div className="flex items-center gap-2">
                          <Calendar className="h-4 w-4" />
                          Follow up: {lead.followUpDate}
                        </div>
                      </div>
                      <div className="flex gap-2 mt-4">
                        <Button size="sm" variant="outline">Send Message</Button>
                        <Button size="sm" variant="outline">Move</Button>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>

              {/* Applied */}
              <div className="space-y-4">
                <div className="bg-purple-50 dark:bg-purple-950/20 border border-purple-200 dark:border-purple-800 rounded-lg p-4">
                  <h3 className="font-bold text-purple-900 dark:text-purple-100 mb-2">✅ Applied</h3>
                  <p className="text-sm text-purple-700 dark:text-purple-200">{leadStatuses.applied} leads</p>
                </div>
                {leads.filter(l => l.status === 'applied').map(lead => (
                  <Card key={lead.id} className="border-l-4 border-l-purple-500 hover:shadow-md transition-shadow">
                    <CardContent className="pt-4">
                      <h4 className="font-semibold">{lead.name}</h4>
                      <div className="space-y-2 mt-2 text-sm text-muted-foreground">
                        <div className="flex items-center gap-2">
                          <Mail className="h-4 w-4" />
                          {lead.email}
                        </div>
                        <div className="flex items-center gap-2">
                          <Phone className="h-4 w-4" />
                          {lead.phone}
                        </div>
                        <div className="flex items-center gap-2">
                          <Calendar className="h-4 w-4" />
                          Applied {lead.createdAt}
                        </div>
                      </div>
                      <div className="flex gap-2 mt-4">
                        <Button size="sm" variant="default">Admit</Button>
                        <Button size="sm" variant="outline">More Info</Button>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>
          </TabsContent>

          <TabsContent value="sources" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Lead Sources Analysis</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {[
                    { source: 'QR Code', leads: 12, percentage: 30 },
                    { source: 'Website', leads: 10, percentage: 25 },
                    { source: 'Social Media', leads: 8, percentage: 20 },
                    { source: 'Campus Tour', leads: 7, percentage: 18 },
                    { source: 'Referral', leads: 3, percentage: 7 },
                  ].map((item, idx) => (
                    <div key={idx} className="space-y-2">
                      <div className="flex items-center justify-between">
                        <span className="font-medium">{item.source}</span>
                        <span className="font-bold">{item.leads} leads</span>
                      </div>
                      <div className="w-full bg-muted rounded-full h-2">
                        <div
                          className="bg-primary h-2 rounded-full"
                          style={{ width: `${item.percentage}%` }}
                        />
                      </div>
                      <p className="text-xs text-muted-foreground">{item.percentage}% of total</p>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Source Performance</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {[
                    { source: 'QR Code', conversionRate: 45, quality: 'High' },
                    { source: 'Website', conversionRate: 35, quality: 'Medium' },
                    { source: 'Social Media', conversionRate: 25, quality: 'Medium' },
                    { source: 'Campus Tour', conversionRate: 60, quality: 'Very High' },
                  ].map((item, idx) => (
                    <div key={idx} className="flex items-center justify-between p-3 border rounded-lg">
                      <div>
                        <p className="font-medium">{item.source}</p>
                        <p className="text-sm text-muted-foreground">Conversion rate: {item.conversionRate}%</p>
                      </div>
                      <span className={`text-xs px-3 py-1 rounded-full font-medium ${item.quality === 'Very High' ? 'bg-green-100 dark:bg-green-950 text-green-700 dark:text-green-400' :
                        item.quality === 'High' ? 'bg-blue-100 dark:bg-blue-950 text-blue-700 dark:text-blue-400' :
                          'bg-orange-100 dark:bg-orange-950 text-orange-700 dark:text-orange-400'
                        }`}>
                        {item.quality}
                      </span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="qr" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <QrCode className="h-5 w-5" />
                  QR Code Campaign Management
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {[
                    { name: 'Main Campus Hoarding', scans: 156, conversions: 45, ctr: '28.8%' },
                    { name: 'Print Brochures', scans: 89, conversions: 31, ctr: '34.8%' },
                    { name: 'Digital Campaign', scans: 203, conversions: 51, ctr: '25.1%' },
                  ].map((campaign, idx) => (
                    <div key={idx} className="p-4 border rounded-lg">
                      <h4 className="font-semibold mb-3">{campaign.name}</h4>
                      <div className="grid grid-cols-3 gap-4">
                        <div className="bg-muted p-3 rounded">
                          <p className="text-xs text-muted-foreground">Scans</p>
                          <p className="font-bold text-lg">{campaign.scans}</p>
                        </div>
                        <div className="bg-muted p-3 rounded">
                          <p className="text-xs text-muted-foreground">Conversions</p>
                          <p className="font-bold text-lg">{campaign.conversions}</p>
                        </div>
                        <div className="bg-muted p-3 rounded">
                          <p className="text-xs text-muted-foreground">CTR</p>
                          <p className="font-bold text-lg text-green-600">{campaign.ctr}</p>
                        </div>
                      </div>
                      <Button variant="outline" size="sm" className="mt-3">View Details</Button>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Generate QR Codes</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="p-6 border-2 border-dashed border-border rounded-lg text-center">
                    <QrCode className="h-12 w-12 mx-auto mb-3 opacity-50" />
                    <p className="font-medium mb-4">Create new QR codes for campaigns</p>
                    <Button>Generate QR Code</Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </DashboardLayout>
  )
}
