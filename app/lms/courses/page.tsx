'use client'

import { DashboardLayout } from '@/components/dashboard-layout'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { mockCourses, mockAssignments, mockStudyMaterials } from '@/lib/mock-data'
import { BookOpen, Users, Clock, Star, FileText, Download, Plus } from 'lucide-react'

export default function CoursesPage() {
  return (
    <DashboardLayout currentPage="/lms/courses">
      <div className="p-6 sm:p-8">
        <div className="mb-8 flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold">Courses</h1>
            <p className="text-muted-foreground mt-2">Manage academic courses and learning materials</p>
          </div>
          <Button className="gap-2">
            <Plus className="h-4 w-4" />
            Create Course
          </Button>
        </div>

        {/* Course Stats */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium text-muted-foreground">Active Courses</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{mockCourses.length}</div>
              <p className="text-xs text-blue-600 mt-2">This semester</p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium text-muted-foreground">Total Students</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{mockCourses.reduce((acc, course) => acc + course.students, 0)}</div>
              <p className="text-xs text-green-600 mt-2">Enrolled</p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium text-muted-foreground">Study Materials</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{mockStudyMaterials.length}</div>
              <p className="text-xs text-purple-600 mt-2">Uploaded</p>
            </CardContent>
          </Card>
        </div>

        {/* Courses List */}
        <div className="space-y-6">
          {mockCourses.map((course) => (
            <Card key={course.id} className="hover:border-primary/50 transition-colors">
              <CardHeader>
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-2">
                      <div className="h-10 w-10 bg-primary/10 rounded-lg flex items-center justify-center">
                        <BookOpen className="h-6 w-6 text-primary" />
                      </div>
                      <div>
                        <h3 className="font-bold text-lg">{course.name}</h3>
                        <p className="text-sm text-muted-foreground">{course.code}</p>
                      </div>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="flex items-center gap-1">
                      <Star className="h-4 w-4 text-yellow-500 fill-yellow-500" />
                      <span className="font-semibold">4.5</span>
                    </div>
                    <p className="text-xs text-muted-foreground">Rating</p>
                  </div>
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                <p className="text-muted-foreground">{course.description}</p>
                
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                  <div className="bg-muted p-3 rounded-lg">
                    <p className="text-xs text-muted-foreground">Instructor</p>
                    <p className="font-semibold text-sm">{course.instructor}</p>
                  </div>
                  <div className="bg-muted p-3 rounded-lg">
                    <p className="text-xs text-muted-foreground">Students</p>
                    <p className="font-semibold text-sm flex items-center gap-1">
                      <Users className="h-4 w-4" />
                      {course.students}
                    </p>
                  </div>
                  <div className="bg-muted p-3 rounded-lg">
                    <p className="text-xs text-muted-foreground">Credits</p>
                    <p className="font-semibold text-sm">{course.credits}</p>
                  </div>
                  <div className="bg-muted p-3 rounded-lg">
                    <p className="text-xs text-muted-foreground">Semester</p>
                    <p className="font-semibold text-sm">{course.semester}</p>
                  </div>
                </div>

                <div className="flex gap-2">
                  <Button variant="default" size="sm">View Course</Button>
                  <Button variant="outline" size="sm">Edit Details</Button>
                  <Button variant="outline" size="sm">View Materials</Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Study Materials */}
        <div className="mt-12">
          <h2 className="text-2xl font-bold mb-6">Study Materials</h2>
          <div className="space-y-4">
            {mockStudyMaterials.map((material) => (
              <Card key={material.id}>
                <CardContent className="pt-6">
                  <div className="flex items-start justify-between">
                    <div className="flex items-start gap-4">
                      <div className="h-12 w-12 bg-primary/10 rounded-lg flex items-center justify-center flex-shrink-0">
                        <FileText className="h-6 w-6 text-primary" />
                      </div>
                      <div>
                        <h4 className="font-semibold">{material.title}</h4>
                        <div className="flex items-center gap-4 mt-1 text-sm text-muted-foreground">
                          <span>Course: {material.courseId}</span>
                          <span>Type: {material.type}</span>
                          <span>Size: {material.size}</span>
                        </div>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="flex items-center gap-1 mb-2">
                        <Download className="h-4 w-4" />
                        <span className="font-semibold">{material.downloads}</span>
                      </div>
                      <p className="text-xs text-muted-foreground">{material.uploadedDate}</p>
                    </div>
                  </div>
                  <div className="flex gap-2 mt-4">
                    <Button size="sm" variant="outline">
                      <Download className="h-4 w-4 mr-1" />
                      Download
                    </Button>
                    <Button size="sm" variant="outline">Preview</Button>
                    <Button size="sm" variant="outline">Share</Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Assignments */}
        <div className="mt-12">
          <h2 className="text-2xl font-bold mb-6">Pending Assignments</h2>
          <div className="space-y-4">
            {mockAssignments.map((assignment) => (
              <Card key={assignment.id}>
                <CardContent className="pt-6">
                  <div className="flex items-start justify-between mb-3">
                    <div>
                      <h4 className="font-semibold">{assignment.title}</h4>
                      <p className="text-sm text-muted-foreground mt-1">{assignment.description}</p>
                    </div>
                    <div className="text-right">
                      <p className="font-semibold text-lg">{assignment.submittedBy}/{assignment.totalStudents}</p>
                      <p className="text-xs text-muted-foreground">Submitted</p>
                    </div>
                  </div>
                  
                  <div className="w-full bg-muted rounded-full h-2 mb-3">
                    <div 
                      className="bg-primary h-2 rounded-full" 
                      style={{ width: `${(assignment.submittedBy / assignment.totalStudents) * 100}%` }}
                    />
                  </div>

                  <div className="flex items-center justify-between text-sm mb-3">
                    <span className="text-muted-foreground">Due: {assignment.dueDate}</span>
                    <span className="font-medium">
                      {((assignment.submittedBy / assignment.totalStudents) * 100).toFixed(0)}% submission rate
                    </span>
                  </div>

                  <div className="flex gap-2">
                    <Button size="sm" variant="outline">View Submissions</Button>
                    <Button size="sm" variant="outline">Grade Students</Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </DashboardLayout>
  )
}
