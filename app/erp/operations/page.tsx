'use client'

import { DashboardLayout } from '@/components/dashboard-layout'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { mockTransportGPS, mockBiometricAttendance } from '@/lib/mock-data'
import { MapPin, Bus, Clock, Users, AlertCircle, CheckCircle } from 'lucide-react'

export default function OperationsPage() {
  return (
    <DashboardLayout currentPage="/erp/operations">
      <div className="p-6 sm:p-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold">Operations Dashboard</h1>
          <p className="text-muted-foreground mt-2">Real-time transport tracking and attendance management</p>
        </div>

        <Tabs defaultValue="transport" className="space-y-6">
          <TabsList className="grid w-full grid-cols-2 lg:w-auto">
            <TabsTrigger value="transport">Transport GPS</TabsTrigger>
            <TabsTrigger value="attendance">Attendance</TabsTrigger>
          </TabsList>

          <TabsContent value="transport" className="space-y-6">
            {/* Quick Stats */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <Card>
                <CardHeader className="pb-3">
                  <CardTitle className="text-sm font-medium text-muted-foreground">Active Vehicles</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">{mockTransportGPS.length}</div>
                  <p className="text-xs text-green-600 mt-2">All operational</p>
                </CardContent>
              </Card>
              <Card>
                <CardHeader className="pb-3">
                  <CardTitle className="text-sm font-medium text-muted-foreground">Total Students</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">{mockTransportGPS.reduce((acc, bus) => acc + bus.students, 0)}</div>
                  <p className="text-xs text-blue-600 mt-2">Currently in transit</p>
                </CardContent>
              </Card>
              <Card>
                <CardHeader className="pb-3">
                  <CardTitle className="text-sm font-medium text-muted-foreground">Avg Speed</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">{Math.round(mockTransportGPS.reduce((acc, bus) => acc + bus.speed, 0) / mockTransportGPS.length)} km/h</div>
                  <p className="text-xs text-green-600 mt-2">Safe speeds</p>
                </CardContent>
              </Card>
            </div>

            {/* Map Section */}
            <Card>
              <CardHeader>
                <CardTitle>Live GPS Tracking Map</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="h-64 bg-muted rounded-lg flex items-center justify-center border-2 border-dashed border-border">
                  <div className="text-center text-muted-foreground">
                    <MapPin className="h-12 w-12 mx-auto mb-3 opacity-50" />
                    <p>Interactive GPS Map (Integration Ready)</p>
                    <p className="text-sm mt-2">Connect with Google Maps API for real-time tracking</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Vehicle List */}
            <Card>
              <CardHeader>
                <CardTitle>Live Vehicle Status</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {mockTransportGPS.map((bus) => (
                    <div key={bus.id} className="p-4 border rounded-lg hover:bg-muted/50 transition-colors">
                      <div className="flex items-start justify-between mb-3">
                        <div className="flex items-center gap-3">
                          <Bus className="h-6 w-6 text-primary" />
                          <div>
                            <h4 className="font-semibold">{bus.busNo}</h4>
                            <p className="text-sm text-muted-foreground">{bus.route}</p>
                          </div>
                        </div>
                        <div className="flex items-center gap-2">
                          <div className="h-3 w-3 bg-green-500 rounded-full animate-pulse" />
                          <span className="text-sm font-medium">Online</span>
                        </div>
                      </div>
                      <div className="grid grid-cols-3 gap-4 text-sm">
                        <div>
                          <p className="text-muted-foreground">Speed</p>
                          <p className="font-semibold">{bus.speed} km/h</p>
                        </div>
                        <div>
                          <p className="text-muted-foreground">Students</p>
                          <p className="font-semibold">{bus.students} aboard</p>
                        </div>
                        <div>
                          <p className="text-muted-foreground">Location</p>
                          <p className="font-semibold text-xs">{bus.latitude.toFixed(4)}, {bus.longitude.toFixed(4)}</p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Alerts */}
            <Card>
              <CardHeader>
                <CardTitle>Safety Alerts</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <div className="flex items-start gap-3 p-4 bg-orange-50 dark:bg-orange-950/20 rounded-lg border border-orange-200 dark:border-orange-800">
                    <AlertCircle className="h-5 w-5 text-orange-600 flex-shrink-0 mt-0.5" />
                    <div>
                      <p className="font-semibold text-orange-900 dark:text-orange-100">Speed Alert</p>
                      <p className="text-sm text-orange-700 dark:text-orange-200">BUS-003 exceeded safe speed limit (52 km/h)</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3 p-4 bg-green-50 dark:bg-green-950/20 rounded-lg border border-green-200 dark:border-green-800">
                    <CheckCircle className="h-5 w-5 text-green-600 flex-shrink-0 mt-0.5" />
                    <div>
                      <p className="font-semibold text-green-900 dark:text-green-100">All Clear</p>
                      <p className="text-sm text-green-700 dark:text-green-200">All vehicles operating within safety parameters</p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Parent Notifications */}
            <Card>
              <CardHeader>
                <CardTitle>Parent Notifications Sent Today</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-2 text-sm">
                  <p>✓ 45 arrival alerts sent to parents</p>
                  <p>✓ 3 delay notifications (traffic on Route 2)</p>
                  <p>✓ 2 safety alerts for speed violations</p>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="attendance" className="space-y-6">
            {/* Attendance Stats */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <Card>
                <CardHeader className="pb-3">
                  <CardTitle className="text-sm font-medium text-muted-foreground">Total Faculty</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">{mockBiometricAttendance.length}</div>
                  <p className="text-xs text-green-600 mt-2">Today's attendance</p>
                </CardContent>
              </Card>
              <Card>
                <CardHeader className="pb-3">
                  <CardTitle className="text-sm font-medium text-muted-foreground">Present Today</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">{mockBiometricAttendance.length}</div>
                  <p className="text-xs text-green-600 mt-2">100% present</p>
                </CardContent>
              </Card>
              <Card>
                <CardHeader className="pb-3">
                  <CardTitle className="text-sm font-medium text-muted-foreground">Avg Work Hours</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">{(mockBiometricAttendance.reduce((acc, emp) => acc + parseFloat(emp.hoursWorked), 0) / mockBiometricAttendance.length).toFixed(1)}h</div>
                  <p className="text-xs text-blue-600 mt-2">Daily average</p>
                </CardContent>
              </Card>
            </div>

            {/* Biometric Device Status */}
            <Card>
              <CardHeader>
                <CardTitle>Biometric Device Status</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {['Main Gate', 'Lab Block', 'Admin Office', 'Library'].map((location, idx) => (
                    <div key={idx} className="flex items-center justify-between p-3 border rounded-lg">
                      <span className="font-medium">{location}</span>
                      <div className="flex items-center gap-2">
                        <div className="h-2 w-2 bg-green-500 rounded-full" />
                        <span className="text-sm text-green-600">Online</span>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Faculty Attendance */}
            <Card>
              <CardHeader>
                <CardTitle>Faculty Daily Attendance</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {mockBiometricAttendance.map((record) => (
                    <div key={record.id} className="p-4 border rounded-lg">
                      <div className="flex items-center justify-between mb-2">
                        <div>
                          <h4 className="font-semibold">Prof. Name</h4>
                          <p className="text-sm text-muted-foreground">ID: {record.teacherId}</p>
                        </div>
                        <div className="flex items-center gap-2">
                          <Clock className="h-5 w-5 text-primary" />
                        </div>
                      </div>
                      <div className="grid grid-cols-4 gap-2 text-sm">
                        <div className="bg-muted p-2 rounded">
                          <p className="text-muted-foreground text-xs">Check-In</p>
                          <p className="font-semibold">{record.checkIn}</p>
                        </div>
                        <div className="bg-muted p-2 rounded">
                          <p className="text-muted-foreground text-xs">Check-Out</p>
                          <p className="font-semibold">{record.checkOut}</p>
                        </div>
                        <div className="bg-muted p-2 rounded">
                          <p className="text-muted-foreground text-xs">Hours</p>
                          <p className="font-semibold">{record.hoursWorked}h</p>
                        </div>
                        <div className="bg-green-50 dark:bg-green-950/20 p-2 rounded border border-green-200 dark:border-green-800">
                          <p className="text-muted-foreground text-xs">Status</p>
                          <p className="font-semibold text-green-600 dark:text-green-400">Present</p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Leave Management */}
            <Card>
              <CardHeader>
                <CardTitle>Leave Management</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {[
                    { name: 'Dr. Rajesh', type: 'Medical', days: 2, status: 'Approved' },
                    { name: 'Ms. Sneha', type: 'Casual', days: 1, status: 'Pending' },
                  ].map((leave, idx) => (
                    <div key={idx} className="flex items-center justify-between p-3 border rounded-lg">
                      <div>
                        <p className="font-medium">{leave.name}</p>
                        <p className="text-sm text-muted-foreground">{leave.type} • {leave.days} day(s)</p>
                      </div>
                      <span className={`text-sm font-semibold ${leave.status === 'Approved' ? 'text-green-600' : 'text-orange-600'}`}>
                        {leave.status}
                      </span>
                    </div>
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
