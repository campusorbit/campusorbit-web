'use client'

import { DashboardLayout } from '@/components/dashboard-layout'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { mockUsers, mockStudentProfiles, mockTeacherProfiles } from '@/lib/mock-data'
import { Users, Mail, Phone, MapPin, Award, Search } from 'lucide-react'

export default function DirectoryPage() {
  const studentCount = mockUsers.filter(u => u.role === 'student').length
  const teacherCount = mockUsers.filter(u => u.role === 'teacher').length

  return (
    <DashboardLayout currentPage="/campus/directory">
      <div className="p-6 sm:p-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold">Campus Directory</h1>
          <p className="text-muted-foreground mt-2">Find and connect with students and faculty</p>
        </div>

        {/* Directory Stats */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium text-muted-foreground">Total Users</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{mockUsers.length}</div>
              <p className="text-xs text-blue-600 mt-2">On campus</p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium text-muted-foreground">Students</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{studentCount}</div>
              <p className="text-xs text-green-600 mt-2">Enrolled</p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium text-muted-foreground">Faculty</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{teacherCount}</div>
              <p className="text-xs text-purple-600 mt-2">Teaching</p>
            </CardContent>
          </Card>
        </div>

        {/* Search */}
        <Card className="mb-8">
          <CardContent className="pt-6">
            <div className="flex gap-2">
              <div className="flex-1 relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                <input
                  type="text"
                  placeholder="Search by name, email, or ID..."
                  className="w-full pl-10 pr-4 py-2 border border-input rounded-lg bg-background"
                />
              </div>
              <Button>Search</Button>
            </div>
          </CardContent>
        </Card>

        {/* Tabs */}
        <Tabs defaultValue="students" className="space-y-6">
          <TabsList className="grid w-full grid-cols-2 lg:w-auto">
            <TabsTrigger value="students">Students</TabsTrigger>
            <TabsTrigger value="faculty">Faculty</TabsTrigger>
          </TabsList>

          <TabsContent value="students" className="space-y-6">
            <div className="space-y-4">
              {mockStudentProfiles.map((student) => (
                <Card key={student.id} className="hover:shadow-md transition-shadow">
                  <CardContent className="pt-6">
                    <div className="flex items-start gap-4">
                      <div className="h-12 w-12 bg-blue-100 dark:bg-blue-950 rounded-full flex items-center justify-center flex-shrink-0">
                        <span className="text-lg">👨‍🎓</span>
                      </div>
                      <div className="flex-1">
                        <div className="flex items-start justify-between mb-2">
                          <div>
                            <h4 className="font-bold text-lg">{student.name}</h4>
                            <p className="text-sm text-muted-foreground">{student.rollNo}</p>
                          </div>
                          <div className="text-right">
                            <div className="font-bold">CGPA: {student.cgpa}</div>
                            <p className="text-xs text-muted-foreground">Grade: A</p>
                          </div>
                        </div>
                        <div className="space-y-1 text-sm text-muted-foreground mb-3">
                          <div className="flex items-center gap-2">
                            <Mail className="h-4 w-4" />
                            {student.email}
                          </div>
                          <div className="flex items-center gap-2">
                            <Phone className="h-4 w-4" />
                            {student.phone}
                          </div>
                          <div className="flex items-center gap-2">
                            <MapPin className="h-4 w-4" />
                            {student.department}
                          </div>
                        </div>
                        <div className="flex gap-2">
                          <div className="text-xs bg-blue-100 dark:bg-blue-950 text-blue-700 dark:text-blue-400 px-2 py-1 rounded">
                            Attendance: {student.attendance}%
                          </div>
                          <div className={`text-xs px-2 py-1 rounded ${
                            student.feesStatus === 'paid' 
                              ? 'bg-green-100 dark:bg-green-950 text-green-700 dark:text-green-400' 
                              : 'bg-orange-100 dark:bg-orange-950 text-orange-700 dark:text-orange-400'
                          }`}>
                            Fees: {student.feesStatus === 'paid' ? 'Paid' : 'Pending'}
                          </div>
                        </div>
                      </div>
                      <div className="flex gap-2">
                        <Button size="sm" variant="outline">Message</Button>
                        <Button size="sm" variant="outline">View Profile</Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>

            {/* Additional students list */}
            <Card>
              <CardHeader>
                <CardTitle>More Students</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {[
                    { name: 'Priya Sharma', roll: 'ECE-2023-042', cgpa: 8.92, dept: 'ECE' },
                    { name: 'Rohan Singh', roll: 'CSE-2023-045', cgpa: 7.85, dept: 'CSE' },
                    { name: 'Anjali Patel', roll: 'ECE-2023-028', cgpa: 9.15, dept: 'ECE' },
                  ].map((student, idx) => (
                    <div key={idx} className="flex items-center justify-between p-3 border rounded-lg hover:bg-muted/50 transition-colors">
                      <div>
                        <p className="font-medium">{student.name}</p>
                        <p className="text-sm text-muted-foreground">{student.roll} • {student.dept}</p>
                      </div>
                      <div className="text-right">
                        <p className="font-semibold">CGPA: {student.cgpa}</p>
                        <Button size="sm" variant="ghost">View</Button>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="faculty" className="space-y-6">
            <div className="space-y-4">
              {mockTeacherProfiles.map((teacher) => (
                <Card key={teacher.id} className="hover:shadow-md transition-shadow">
                  <CardContent className="pt-6">
                    <div className="flex items-start gap-4">
                      <div className="h-12 w-12 bg-purple-100 dark:bg-purple-950 rounded-full flex items-center justify-center flex-shrink-0">
                        <span className="text-lg">👩‍🏫</span>
                      </div>
                      <div className="flex-1">
                        <div className="flex items-start justify-between mb-2">
                          <div>
                            <h4 className="font-bold text-lg">{teacher.name}</h4>
                            <p className="text-sm text-muted-foreground">{teacher.department}</p>
                          </div>
                          <div className="text-right">
                            <div className="flex items-center gap-1 font-semibold">
                              <Award className="h-4 w-4" />
                              {teacher.courses} courses
                            </div>
                            <p className="text-xs text-muted-foreground">{teacher.students} students</p>
                          </div>
                        </div>
                        <div className="space-y-1 text-sm text-muted-foreground mb-3">
                          <div className="flex items-center gap-2">
                            <Mail className="h-4 w-4" />
                            {teacher.email}
                          </div>
                          <div className="flex items-center gap-2">
                            <Phone className="h-4 w-4" />
                            {teacher.phone}
                          </div>
                          <div className="text-xs">
                            <p className="font-medium text-foreground">Qualifications</p>
                            <p className="text-muted-foreground">{teacher.qualifications}</p>
                          </div>
                          <p className="text-xs">
                            <span className="font-medium">Specialization:</span> {teacher.specialization}
                          </p>
                        </div>
                      </div>
                      <div className="flex gap-2">
                        <Button size="sm" variant="outline">Email</Button>
                        <Button size="sm" variant="outline">View Profile</Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>

            {/* Additional faculty list */}
            <Card>
              <CardHeader>
                <CardTitle>More Faculty Members</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {[
                    { name: 'Prof. Rajesh Kumar', dept: 'ECE', specialization: 'Signal Processing', experience: '12 years' },
                    { name: 'Dr. Deepika Singh', dept: 'Computer Science', specialization: 'AI & ML', experience: '10 years' },
                    { name: 'Prof. Vikram Patel', dept: 'Mechanical Engineering', specialization: 'CAD/CAM', experience: '8 years' },
                  ].map((teacher, idx) => (
                    <div key={idx} className="flex items-center justify-between p-3 border rounded-lg hover:bg-muted/50 transition-colors">
                      <div>
                        <p className="font-medium">{teacher.name}</p>
                        <p className="text-sm text-muted-foreground">{teacher.dept} • {teacher.experience}</p>
                      </div>
                      <Button size="sm" variant="ghost">View</Button>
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
