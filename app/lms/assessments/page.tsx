'use client'

import { DashboardLayout } from '@/components/dashboard-layout'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { mockGrades, mockChartData, mockCourses } from '@/lib/mock-data'
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, LineChart, Line } from 'recharts'
import { Award, TrendingUp, Users, Calendar, Plus, Download } from 'lucide-react'

export default function AssessmentsPage() {
  return (
    <DashboardLayout currentPage="/lms/assessments">
      <div className="p-6 sm:p-8">
        <div className="mb-8 flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold">Assessments & Grading</h1>
            <p className="text-muted-foreground mt-2">Track student performance and manage evaluations</p>
          </div>
          <Button className="gap-2">
            <Plus className="h-4 w-4" />
            Create Assessment
          </Button>
        </div>

        {/* Performance Stats */}
        <div className="grid grid-cols-1 sm:grid-cols-4 gap-4 mb-8">
          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium text-muted-foreground">Avg Score</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">88.5%</div>
              <p className="text-xs text-green-600 mt-2">Excellent performance</p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium text-muted-foreground">Students Evaluated</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{mockGrades.length}</div>
              <p className="text-xs text-blue-600 mt-2">This semester</p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium text-muted-foreground">Pass Rate</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">95%</div>
              <p className="text-xs text-green-600 mt-2">Above target</p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium text-muted-foreground">Pending Grading</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">12</div>
              <p className="text-xs text-orange-600 mt-2">Requires attention</p>
            </CardContent>
          </Card>
        </div>

        <Tabs defaultValue="grades" className="space-y-6">
          <TabsList className="grid w-full grid-cols-3 lg:w-auto">
            <TabsTrigger value="grades">Grade Distribution</TabsTrigger>
            <TabsTrigger value="performance">Performance Trends</TabsTrigger>
            <TabsTrigger value="rubric">Assessment Rubrics</TabsTrigger>
          </TabsList>

          <TabsContent value="grades" className="space-y-6">
            {/* Grade Distribution Chart */}
            <Card>
              <CardHeader>
                <CardTitle>Class Performance Distribution</CardTitle>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <BarChart data={[
                    { grade: 'A+', students: 8, percentage: 18 },
                    { grade: 'A', students: 15, percentage: 34 },
                    { grade: 'B+', students: 12, percentage: 27 },
                    { grade: 'B', students: 7, percentage: 16 },
                    { grade: 'C', students: 2, percentage: 5 },
                  ]}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="grade" />
                    <YAxis />
                    <Tooltip />
                    <Legend />
                    <Bar dataKey="students" fill="#4f46e5" name="Number of Students" />
                  </BarChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>

            {/* Student Grades */}
            <Card>
              <CardHeader>
                <CardTitle>Student Grades by Course</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {mockGrades.map((grade) => (
                    <div key={grade.id} className="p-4 border rounded-lg hover:bg-muted/50 transition-colors">
                      <div className="flex items-start justify-between mb-3">
                        <div>
                          <h4 className="font-semibold">Student {grade.studentId}</h4>
                          <p className="text-sm text-muted-foreground">Course {grade.courseId}</p>
                        </div>
                        <div className="text-right">
                          <div className={`text-2xl font-bold ${
                            grade.grade === 'A+' ? 'text-green-600' :
                            grade.grade === 'A' ? 'text-green-600' :
                            grade.grade === 'B+' ? 'text-blue-600' :
                            'text-orange-600'
                          }`}>
                            {grade.grade}
                          </div>
                          <p className="text-xs text-muted-foreground">Final Grade</p>
                        </div>
                      </div>
                      
                      <div className="grid grid-cols-3 gap-3 text-sm">
                        <div className="bg-muted p-3 rounded">
                          <p className="text-muted-foreground text-xs">Midterm</p>
                          <p className="font-bold">{grade.midterm}/100</p>
                        </div>
                        <div className="bg-muted p-3 rounded">
                          <p className="text-muted-foreground text-xs">Endterm</p>
                          <p className="font-bold">{grade.endterm}/100</p>
                        </div>
                        <div className="bg-muted p-3 rounded">
                          <p className="text-muted-foreground text-xs">Assignment</p>
                          <p className="font-bold">{grade.assignment}/100</p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Grade Ranges */}
            <Card>
              <CardHeader>
                <CardTitle>Grade Scale</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {[
                    { grade: 'A+', range: '90-100', description: 'Excellent' },
                    { grade: 'A', range: '80-89', description: 'Very Good' },
                    { grade: 'B+', range: '70-79', description: 'Good' },
                    { grade: 'B', range: '60-69', description: 'Satisfactory' },
                    { grade: 'C', range: '<60', description: 'Needs Improvement' },
                  ].map((item, idx) => (
                    <div key={idx} className="flex items-center justify-between p-3 border rounded-lg">
                      <div>
                        <p className="font-semibold">{item.grade}</p>
                        <p className="text-sm text-muted-foreground">{item.description}</p>
                      </div>
                      <div className="font-semibold">{item.range}</div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="performance" className="space-y-6">
            {/* Performance Trend */}
            <Card>
              <CardHeader>
                <CardTitle>Student Performance Over Time</CardTitle>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <LineChart data={mockChartData.attendanceRate}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="week" />
                    <YAxis domain={[0, 100]} />
                    <Tooltip />
                    <Legend />
                    <Line type="monotone" dataKey="rate" stroke="#4f46e5" name="Class Average Score %" />
                  </LineChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>

            {/* Performance Insights */}
            <div className="grid md:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle>Top Performers</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    {[
                      { name: 'Priya Sharma', grade: 'A+', avgScore: 96 },
                      { name: 'Arjun Patel', grade: 'A', avgScore: 88 },
                      { name: 'Anjali Gupta', grade: 'A', avgScore: 85 },
                    ].map((student, idx) => (
                      <div key={idx} className="flex items-center justify-between p-3 border rounded-lg bg-green-50 dark:bg-green-950/20 border-green-200 dark:border-green-800">
                        <div>
                          <p className="font-medium">{student.name}</p>
                          <p className="text-sm text-muted-foreground">Avg: {student.avgScore}%</p>
                        </div>
                        <span className="text-lg font-bold text-green-600">{student.grade}</span>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Needs Support</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    {[
                      { name: 'Rohit Singh', grade: 'B', avgScore: 68 },
                      { name: 'Sneha Verma', grade: 'B', avgScore: 65 },
                    ].map((student, idx) => (
                      <div key={idx} className="flex items-center justify-between p-3 border rounded-lg bg-orange-50 dark:bg-orange-950/20 border-orange-200 dark:border-orange-800">
                        <div>
                          <p className="font-medium">{student.name}</p>
                          <p className="text-sm text-muted-foreground">Avg: {student.avgScore}%</p>
                        </div>
                        <Button size="sm" variant="outline">Help Plan</Button>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Course Comparison */}
            <Card>
              <CardHeader>
                <CardTitle>Performance by Course</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {mockCourses.map((course) => (
                    <div key={course.id} className="flex items-center justify-between p-3 border rounded-lg">
                      <div>
                        <p className="font-medium">{course.name}</p>
                        <p className="text-sm text-muted-foreground">{course.students} students enrolled</p>
                      </div>
                      <div className="text-right">
                        <p className="font-bold text-lg">87%</p>
                        <p className="text-xs text-green-600">Class Avg</p>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="rubric" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Assessment Rubrics</CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                {[
                  {
                    name: 'Programming Assignment',
                    criteria: [
                      { name: 'Code Quality', weight: '30%', points: 30 },
                      { name: 'Functionality', weight: '40%', points: 40 },
                      { name: 'Documentation', weight: '20%', points: 20 },
                      { name: 'Testing', weight: '10%', points: 10 },
                    ],
                  },
                  {
                    name: 'Research Project',
                    criteria: [
                      { name: 'Research Depth', weight: '30%', points: 30 },
                      { name: 'Presentation', weight: '30%', points: 30 },
                      { name: 'Originality', weight: '25%', points: 25 },
                      { name: 'References', weight: '15%', points: 15 },
                    ],
                  },
                ].map((rubric, idx) => (
                  <div key={idx} className="border rounded-lg p-6">
                    <h4 className="font-bold text-lg mb-4">{rubric.name}</h4>
                    <div className="space-y-3">
                      {rubric.criteria.map((criterion, cidx) => (
                        <div key={cidx} className="flex items-center justify-between p-3 bg-muted rounded-lg">
                          <div className="flex-1">
                            <p className="font-medium">{criterion.name}</p>
                            <div className="w-24 h-2 bg-background rounded-full mt-1">
                              <div 
                                className="h-full bg-primary rounded-full" 
                                style={{ width: `${criterion.weight}` }}
                              />
                            </div>
                          </div>
                          <div className="text-right ml-4">
                            <p className="font-bold">{criterion.points} pts</p>
                            <p className="text-xs text-muted-foreground">{criterion.weight}</p>
                          </div>
                        </div>
                      ))}
                    </div>
                    <div className="mt-4 p-3 bg-primary/10 rounded-lg">
                      <p className="font-medium text-sm">Total: <span className="font-bold">100 points</span></p>
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>

            {/* Rubric Templates */}
            <Card>
              <CardHeader>
                <CardTitle>Save Assessment Rubric</CardTitle>
              </CardHeader>
              <CardContent>
                <Button className="w-full">Create Custom Rubric</Button>
              </CardContent>
            </Card>

            {/* Export Options */}
            <Card>
              <CardHeader>
                <CardTitle>Export & Reports</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid md:grid-cols-2 gap-4">
                  <Button variant="outline" className="h-auto py-6 flex flex-col items-center gap-2">
                    <Download className="h-5 w-5" />
                    <span>Download Report Card</span>
                  </Button>
                  <Button variant="outline" className="h-auto py-6 flex flex-col items-center gap-2">
                    <Download className="h-5 w-5" />
                    <span>Export Grades (CSV)</span>
                  </Button>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </DashboardLayout>
  )
}
