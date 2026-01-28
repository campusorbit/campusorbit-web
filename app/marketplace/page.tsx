'use client'

import Link from 'next/link'
import { DashboardLayout } from '@/components/dashboard-layout'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { mockMarketplaceIntegrations } from '@/lib/mock-data'
import { ShoppingCart, Zap, Star, Download } from 'lucide-react'

export default function MarketplacePage() {
  const categories = [
    { name: 'Academic Content', count: 4 },
    { name: 'Fee Financing', count: 3 },
    { name: 'VR Learning', count: 2 },
    { name: 'Assessment', count: 2 },
  ]

  return (
    <DashboardLayout currentPage="/marketplace">
      <div className="p-6 sm:p-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold">Power-Ups Marketplace</h1>
          <p className="text-muted-foreground mt-2">Extend Studybase Pro with third-party integrations</p>
        </div>

        {/* Featured Integrations */}
        <div className="mb-8">
          <h2 className="text-2xl font-bold mb-4">Featured Integrations</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {mockMarketplaceIntegrations.slice(0, 3).map((integration) => (
              <Card key={integration.id} className="border-primary/30 hover:border-primary/50 transition-colors hover:shadow-md">
                <CardHeader>
                  <div className="flex items-start justify-between mb-3">
                    <span className="text-4xl">{integration.icon}</span>
                    <Star className="h-5 w-5 text-yellow-500 fill-yellow-500" />
                  </div>
                  <CardTitle className="text-lg">{integration.name}</CardTitle>
                  <p className="text-xs text-muted-foreground mt-1">{integration.category}</p>
                </CardHeader>
                <CardContent className="space-y-4">
                  <p className="text-sm text-muted-foreground">{integration.description}</p>
                  <div className="flex items-center gap-2 text-xs text-green-600">
                    <div className="h-2 w-2 bg-green-500 rounded-full" />
                    <span>Active in 500+ institutions</span>
                  </div>
                  <Button className="w-full">Install</Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Browse by Category */}
        <div className="mb-8">
          <h2 className="text-2xl font-bold mb-4">Browse by Category</h2>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            {categories.map((cat, idx) => (
              <Button key={idx} variant="outline" className="h-auto py-4 flex flex-col items-center gap-2">
                <Zap className="h-5 w-5" />
                <span className="text-center text-sm">{cat.name}</span>
                <span className="text-xs text-muted-foreground">{cat.count} apps</span>
              </Button>
            ))}
          </div>
        </div>

        {/* All Integrations */}
        <div>
          <h2 className="text-2xl font-bold mb-4">All Power-Ups</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {mockMarketplaceIntegrations.map((integration) => (
              <Card key={integration.id} className="hover:shadow-md transition-shadow">
                <CardHeader>
                  <div className="flex items-start justify-between mb-3">
                    <span className="text-4xl">{integration.icon}</span>
                    <div className="flex items-center gap-1">
                      <Star className="h-4 w-4 text-yellow-500 fill-yellow-500" />
                      <span className="text-xs font-medium">4.8</span>
                    </div>
                  </div>
                  <CardTitle className="text-lg">{integration.name}</CardTitle>
                  <p className="text-xs text-muted-foreground mt-1">{integration.category}</p>
                </CardHeader>
                <CardContent className="space-y-4">
                  <p className="text-sm text-muted-foreground">{integration.description}</p>
                  <div className="space-y-2 text-xs text-muted-foreground">
                    <div className="flex items-center gap-2">
                      <Download className="h-3 w-3" />
                      <span>250+ installs</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <div className="h-2 w-2 bg-green-500 rounded-full" />
                      <span>Verified by Studybase</span>
                    </div>
                  </div>
                  <Button className="w-full" variant="outline">
                    Learn More
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Developer Section */}
        <Card className="mt-12 bg-primary/5 border-primary/20">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Zap className="h-5 w-5 text-primary" />
              Become a Provider
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-muted-foreground mb-4">
              Build and distribute your own integrations on the Studybase Pro marketplace. Reach thousands of educational institutions.
            </p>
            <div className="grid md:grid-cols-2 gap-4 mb-6">
              <div>
                <h4 className="font-semibold mb-2">Benefits</h4>
                <ul className="space-y-1 text-sm">
                  <li>✓ API access and documentation</li>
                  <li>✓ Revenue sharing program</li>
                  <li>✓ Marketing support</li>
                </ul>
              </div>
              <div>
                <h4 className="font-semibold mb-2">Requirements</h4>
                <ul className="space-y-1 text-sm">
                  <li>✓ Working integration or app</li>
                  <li>✓ Support commitment</li>
                  <li>✓ Data security compliance</li>
                </ul>
              </div>
            </div>
            <Button>Apply as Developer</Button>
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  )
}
