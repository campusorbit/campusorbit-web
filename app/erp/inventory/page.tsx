'use client'

import { DashboardLayout } from '@/components/dashboard-layout'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { mockInventory } from '@/lib/mock-data'
import { Package, AlertCircle, TrendingDown, Plus, Edit2, Trash2 } from 'lucide-react'

export default function InventoryPage() {
  return (
    <DashboardLayout currentPage="/erp/inventory">
      <div className="p-6 sm:p-8">
        <div className="mb-8 flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold">Inventory Management</h1>
            <p className="text-muted-foreground mt-2">Manage assets, equipment, and supplies</p>
          </div>
          <Button className="gap-2">
            <Plus className="h-4 w-4" />
            Add Item
          </Button>
        </div>

        <Tabs defaultValue="assets" className="space-y-6">
          <TabsList className="grid w-full grid-cols-3 lg:w-auto">
            <TabsTrigger value="assets">Assets</TabsTrigger>
            <TabsTrigger value="vendors">Vendors</TabsTrigger>
            <TabsTrigger value="orders">Orders</TabsTrigger>
          </TabsList>

          <TabsContent value="assets" className="space-y-6">
            {/* Inventory Stats */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <Card>
                <CardHeader className="pb-3">
                  <CardTitle className="text-sm font-medium text-muted-foreground flex items-center justify-between">
                    <span>Total Items</span>
                    <Package className="h-4 w-4 text-primary" />
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">{mockInventory.reduce((acc, item) => acc + item.quantity, 0)}</div>
                  <p className="text-xs text-blue-600 mt-2">Units in stock</p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader className="pb-3">
                  <CardTitle className="text-sm font-medium text-muted-foreground flex items-center justify-between">
                    <span>Categories</span>
                    <Package className="h-4 w-4 text-green-500" />
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">3</div>
                  <p className="text-xs text-green-600 mt-2">Active categories</p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader className="pb-3">
                  <CardTitle className="text-sm font-medium text-muted-foreground flex items-center justify-between">
                    <span>Low Stock Items</span>
                    <AlertCircle className="h-4 w-4 text-orange-500" />
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">1</div>
                  <p className="text-xs text-orange-600 mt-2">Needs reordering</p>
                </CardContent>
              </Card>
            </div>

            {/* Inventory List */}
            <Card>
              <CardHeader>
                <CardTitle>Asset Inventory</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {mockInventory.map((item) => (
                    <div key={item.id} className="p-4 border rounded-lg hover:bg-muted/50 transition-colors">
                      <div className="flex items-start justify-between mb-3">
                        <div>
                          <h4 className="font-semibold">{item.name}</h4>
                          <p className="text-sm text-muted-foreground">{item.category} • Location: {item.location}</p>
                        </div>
                        <div className="flex items-center gap-2">
                          <Button size="sm" variant="ghost">
                            <Edit2 className="h-4 w-4" />
                          </Button>
                          <Button size="sm" variant="ghost">
                            <Trash2 className="h-4 w-4" />
                          </Button>
                        </div>
                      </div>
                      <div className="grid grid-cols-3 gap-4">
                        <div className="bg-muted p-2 rounded">
                          <p className="text-xs text-muted-foreground">Quantity</p>
                          <p className="font-semibold">{item.quantity} units</p>
                        </div>
                        <div className="bg-muted p-2 rounded">
                          <p className="text-xs text-muted-foreground">Condition</p>
                          <p className={`font-semibold ${item.condition === 'Good' ? 'text-green-600' : item.condition === 'Fair' ? 'text-orange-600' : 'text-red-600'}`}>
                            {item.condition}
                          </p>
                        </div>
                        <div className="bg-muted p-2 rounded">
                          <p className="text-xs text-muted-foreground">Last Updated</p>
                          <p className="font-semibold text-xs">{item.lastUpdated}</p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Low Stock Alert */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <AlertCircle className="h-5 w-5 text-orange-500" />
                  Low Stock Items
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <div className="p-4 bg-orange-50 dark:bg-orange-950/20 rounded-lg border border-orange-200 dark:border-orange-800">
                    <h4 className="font-semibold text-orange-900 dark:text-orange-100">Physics Lab Equipment</h4>
                    <p className="text-sm text-orange-700 dark:text-orange-200 mt-1">Only 15 units remaining • Reorder threshold: 20</p>
                    <Button size="sm" className="mt-3 bg-orange-600 hover:bg-orange-700">
                      Create Purchase Order
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Condition Report */}
            <Card>
              <CardHeader>
                <CardTitle>Asset Condition Summary</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <div className="flex items-center justify-between p-3 bg-green-50 dark:bg-green-950/20 rounded-lg border border-green-200 dark:border-green-800">
                    <span className="font-medium">Good Condition</span>
                    <span className="text-2xl font-bold text-green-600 dark:text-green-400">2</span>
                  </div>
                  <div className="flex items-center justify-between p-3 bg-orange-50 dark:bg-orange-950/20 rounded-lg border border-orange-200 dark:border-orange-800">
                    <span className="font-medium">Fair Condition</span>
                    <span className="text-2xl font-bold text-orange-600 dark:text-orange-400">1</span>
                  </div>
                  <div className="flex items-center justify-between p-3 bg-red-50 dark:bg-red-950/20 rounded-lg border border-red-200 dark:border-red-800">
                    <span className="font-medium">Poor Condition</span>
                    <span className="text-2xl font-bold text-red-600 dark:text-red-400">0</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="vendors" className="space-y-6">
            <Card>
              <CardHeader className="flex items-center justify-between">
                <CardTitle>Vendor Management</CardTitle>
                <Button size="sm">Add Vendor</Button>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {[
                    { name: 'Tech Solutions Ltd', email: 'sales@techsolutions.com', phone: '+91-9876543100', status: 'Active' },
                    { name: 'Lab Equipment Co', email: 'support@labequip.com', phone: '+91-9876543101', status: 'Active' },
                    { name: 'Chemical Supplies Inc', email: 'orders@chemsupply.com', phone: '+91-9876543102', status: 'Active' },
                  ].map((vendor, idx) => (
                    <div key={idx} className="p-4 border rounded-lg">
                      <div className="flex items-start justify-between mb-2">
                        <div>
                          <h4 className="font-semibold">{vendor.name}</h4>
                          <p className="text-sm text-muted-foreground">{vendor.email}</p>
                        </div>
                        <span className="inline-block bg-green-100 dark:bg-green-950 text-green-700 dark:text-green-400 text-xs px-2 py-1 rounded">
                          {vendor.status}
                        </span>
                      </div>
                      <p className="text-sm text-muted-foreground">{vendor.phone}</p>
                      <div className="flex gap-2 mt-3">
                        <Button size="sm" variant="outline">
                          View Orders
                        </Button>
                        <Button size="sm" variant="outline">
                          Contact
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Vendor Performance */}
            <Card>
              <CardHeader>
                <CardTitle>Vendor Performance</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {[
                    { name: 'Tech Solutions Ltd', deliveryRate: 98, qualityScore: 4.5 },
                    { name: 'Lab Equipment Co', deliveryRate: 95, qualityScore: 4.2 },
                    { name: 'Chemical Supplies Inc', deliveryRate: 92, qualityScore: 4.0 },
                  ].map((vendor, idx) => (
                    <div key={idx} className="p-3 border rounded-lg">
                      <p className="font-medium">{vendor.name}</p>
                      <div className="grid grid-cols-2 gap-2 mt-2 text-sm">
                        <div>
                          <p className="text-muted-foreground text-xs">Delivery Rate</p>
                          <p className="font-semibold text-green-600">{vendor.deliveryRate}%</p>
                        </div>
                        <div>
                          <p className="text-muted-foreground text-xs">Quality Score</p>
                          <p className="font-semibold text-blue-600">⭐ {vendor.qualityScore}/5</p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="orders" className="space-y-6">
            <Card>
              <CardHeader className="flex items-center justify-between">
                <CardTitle>Purchase Orders</CardTitle>
                <Button size="sm">Create Order</Button>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {[
                    { id: 'PO-001', vendor: 'Tech Solutions', items: 'Dell Laptops', qty: 25, date: '2024-11-10', status: 'Delivered' },
                    { id: 'PO-002', vendor: 'Lab Equipment Co', items: 'Physics Lab Kit', qty: 15, date: '2024-11-12', status: 'In Transit' },
                    { id: 'PO-003', vendor: 'Chemical Supplies', items: 'Lab Chemicals', qty: 200, date: '2024-11-14', status: 'Processing' },
                  ].map((order) => (
                    <div key={order.id} className="p-4 border rounded-lg">
                      <div className="flex items-start justify-between mb-2">
                        <div>
                          <h4 className="font-semibold">{order.id}</h4>
                          <p className="text-sm text-muted-foreground">{order.vendor} • {order.items}</p>
                        </div>
                        <span className={`text-xs px-2 py-1 rounded font-medium ${
                          order.status === 'Delivered' ? 'bg-green-100 dark:bg-green-950 text-green-700 dark:text-green-400' :
                          order.status === 'In Transit' ? 'bg-blue-100 dark:bg-blue-950 text-blue-700 dark:text-blue-400' :
                          'bg-orange-100 dark:bg-orange-950 text-orange-700 dark:text-orange-400'
                        }`}>
                          {order.status}
                        </span>
                      </div>
                      <div className="grid grid-cols-2 gap-4 mt-3 text-sm">
                        <div>
                          <p className="text-muted-foreground">Quantity</p>
                          <p className="font-semibold">{order.qty} units</p>
                        </div>
                        <div>
                          <p className="text-muted-foreground">Order Date</p>
                          <p className="font-semibold">{order.date}</p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Order Status Overview */}
            <Card>
              <CardHeader>
                <CardTitle>Order Status Distribution</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <div className="flex items-center justify-between p-3 border rounded-lg">
                    <span>Pending</span>
                    <span className="font-bold">2 orders</span>
                  </div>
                  <div className="flex items-center justify-between p-3 border rounded-lg">
                    <span>In Transit</span>
                    <span className="font-bold">1 order</span>
                  </div>
                  <div className="flex items-center justify-between p-3 border rounded-lg">
                    <span>Delivered</span>
                    <span className="font-bold">5 orders</span>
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
