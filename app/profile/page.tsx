'use client'

import { DashboardLayout } from '@/components/dashboard-layout'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { useAuth } from '@/lib/auth-context'
import { Avatar, AvatarImage, AvatarFallback } from '@/components/ui/avatar'
import { Mail, Phone, MapPin, Calendar, Award, Settings, LogOut } from 'lucide-react'

export default function ProfilePage() {
  const { user, logout } = useAuth()

  const roleLabels: Record<string, string> = {
    admin: 'Administrator',
    teacher: 'Faculty Member',
    student: 'Student',
    parent: 'Parent',
    finance_officer: 'Finance Officer',
    employee: 'Employee',
  }

  return (
    <DashboardLayout currentPage="/profile">
      <div className="p-6 sm:p-8 max-w-4xl">
        <div className="mb-8">
          <h1 className="text-3xl font-bold">Profile Settings</h1>
          <p className="text-muted-foreground mt-2">Manage your account and preferences</p>
        </div>

        {/* Profile Card */}
        <Card className="mb-8">
          <CardHeader>
            <CardTitle>Account Information</CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="flex items-center gap-6">
              <Avatar className="h-20 w-20">
                <AvatarFallback>{user?.avatar}</AvatarFallback>
              </Avatar>
              <div>
                <h3 className="text-2xl font-bold">{user?.name}</h3>
                <p className="text-muted-foreground">{roleLabels[user?.role || 'student']}</p>
                <Button variant="outline" size="sm" className="mt-3">Change Avatar</Button>
              </div>
            </div>

            <div className="border-t pt-6">
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <label className="text-sm font-medium text-muted-foreground">Email</label>
                  <div className="flex items-center gap-2 mt-2 text-lg font-medium">
                    <Mail className="h-5 w-5 text-primary" />
                    {user?.email}
                  </div>
                </div>
                <div>
                  <label className="text-sm font-medium text-muted-foreground">Phone</label>
                  <div className="flex items-center gap-2 mt-2 text-lg font-medium">
                    <Phone className="h-5 w-5 text-primary" />
                    {user?.phone || 'Not provided'}
                  </div>
                </div>
              </div>

              <div className="grid md:grid-cols-2 gap-6 mt-6">
                <div>
                  <label className="text-sm font-medium text-muted-foreground">Department/Role</label>
                  <div className="flex items-center gap-2 mt-2 text-lg font-medium">
                    <Award className="h-5 w-5 text-primary" />
                    {user?.department || 'General'}
                  </div>
                </div>
                <div>
                  <label className="text-sm font-medium text-muted-foreground">Member Since</label>
                  <div className="flex items-center gap-2 mt-2 text-lg font-medium">
                    <Calendar className="h-5 w-5 text-primary" />
                    {user?.joinDate || 'N/A'}
                  </div>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Edit Profile */}
        <Card className="mb-8">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Settings className="h-5 w-5" />
              Edit Profile
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <label className="text-sm font-medium">Full Name</label>
              <input
                type="text"
                defaultValue={user?.name}
                className="w-full mt-2 px-4 py-2 border border-input rounded-lg bg-background"
              />
            </div>
            <div className="grid md:grid-cols-2 gap-4">
              <div>
                <label className="text-sm font-medium">Email</label>
                <input
                  type="email"
                  defaultValue={user?.email}
                  className="w-full mt-2 px-4 py-2 border border-input rounded-lg bg-background"
                />
              </div>
              <div>
                <label className="text-sm font-medium">Phone</label>
                <input
                  type="tel"
                  defaultValue={user?.phone}
                  className="w-full mt-2 px-4 py-2 border border-input rounded-lg bg-background"
                />
              </div>
            </div>
            <div>
              <label className="text-sm font-medium">Department</label>
              <input
                type="text"
                defaultValue={user?.department}
                className="w-full mt-2 px-4 py-2 border border-input rounded-lg bg-background"
              />
            </div>
            <Button>Save Changes</Button>
          </CardContent>
        </Card>

        {/* Security */}
        <Card className="mb-8">
          <CardHeader>
            <CardTitle>Security & Password</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <p className="font-medium mb-3">Change Password</p>
              <div className="space-y-3">
                <div>
                  <label className="text-sm font-medium">Current Password</label>
                  <input
                    type="password"
                    placeholder="••••••••"
                    className="w-full mt-2 px-4 py-2 border border-input rounded-lg bg-background"
                  />
                </div>
                <div>
                  <label className="text-sm font-medium">New Password</label>
                  <input
                    type="password"
                    placeholder="••••••••"
                    className="w-full mt-2 px-4 py-2 border border-input rounded-lg bg-background"
                  />
                </div>
                <div>
                  <label className="text-sm font-medium">Confirm Password</label>
                  <input
                    type="password"
                    placeholder="••••••••"
                    className="w-full mt-2 px-4 py-2 border border-input rounded-lg bg-background"
                  />
                </div>
              </div>
              <Button className="mt-4">Update Password</Button>
            </div>
          </CardContent>
        </Card>

        {/* Preferences */}
        <Card className="mb-8">
          <CardHeader>
            <CardTitle>Preferences</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center justify-between p-3 border rounded-lg">
              <div>
                <p className="font-medium">Email Notifications</p>
                <p className="text-sm text-muted-foreground">Receive updates via email</p>
              </div>
              <input type="checkbox" defaultChecked className="h-4 w-4" />
            </div>
            <div className="flex items-center justify-between p-3 border rounded-lg">
              <div>
                <p className="font-medium">SMS Alerts</p>
                <p className="text-sm text-muted-foreground">Receive critical alerts via SMS</p>
              </div>
              <input type="checkbox" defaultChecked className="h-4 w-4" />
            </div>
            <div className="flex items-center justify-between p-3 border rounded-lg">
              <div>
                <p className="font-medium">Two-Factor Authentication</p>
                <p className="text-sm text-muted-foreground">Add extra security to your account</p>
              </div>
              <Button size="sm" variant="outline">Enable</Button>
            </div>
          </CardContent>
        </Card>

        {/* Danger Zone */}
        <Card className="border-red-200 dark:border-red-800">
          <CardHeader>
            <CardTitle className="text-red-600 dark:text-red-400">Danger Zone</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center justify-between p-3 bg-red-50 dark:bg-red-950/20 border border-red-200 dark:border-red-800 rounded-lg">
              <div>
                <p className="font-medium">Logout</p>
                <p className="text-sm text-muted-foreground">End your current session</p>
              </div>
              <Button variant="destructive" onClick={logout}>Logout</Button>
            </div>
            <div className="flex items-center justify-between p-3 bg-red-50 dark:bg-red-950/20 border border-red-200 dark:border-red-800 rounded-lg">
              <div>
                <p className="font-medium">Delete Account</p>
                <p className="text-sm text-muted-foreground">Permanently delete your account and data</p>
              </div>
              <Button variant="outline" className="text-red-600 border-red-200 hover:bg-red-50">Delete</Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  )
}
