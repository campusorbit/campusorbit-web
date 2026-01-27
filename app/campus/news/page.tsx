'use client'

import { DashboardLayout } from '@/components/dashboard-layout'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { mockCampusNews } from '@/lib/mock-data'
import { Calendar, User, MessageSquare, Heart, Share2, Plus, Megaphone } from 'lucide-react'

export default function CampusNewsPage() {
  const newsCategories = {
    event: mockCampusNews.filter(n => n.category === 'event').length,
    announcement: mockCampusNews.filter(n => n.category === 'announcement').length,
  }

  return (
    <DashboardLayout currentPage="/campus/news">
      <div className="p-6 sm:p-8">
        <div className="mb-8 flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold">Campus News & Events</h1>
            <p className="text-muted-foreground mt-2">Stay updated with latest campus announcements</p>
          </div>
          <Button className="gap-2">
            <Plus className="h-4 w-4" />
            Post News
          </Button>
        </div>

        {/* News Stats */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium text-muted-foreground">Total Posts</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{mockCampusNews.length}</div>
              <p className="text-xs text-blue-600 mt-2">This month</p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium text-muted-foreground">Events</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{newsCategories.event}</div>
              <p className="text-xs text-green-600 mt-2">Upcoming</p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium text-muted-foreground">Announcements</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{newsCategories.announcement}</div>
              <p className="text-xs text-purple-600 mt-2">Recent</p>
            </CardContent>
          </Card>
        </div>

        {/* Featured News */}
        <Card className="mb-8 border-2 border-primary/50 bg-gradient-to-r from-primary/5 to-accent/5">
          <CardHeader>
            <div className="flex items-center gap-2">
              <Megaphone className="h-5 w-5 text-primary" />
              <CardTitle>Featured Announcement</CardTitle>
            </div>
          </CardHeader>
          <CardContent>
            <h3 className="text-xl font-bold mb-2">{mockCampusNews[0].title}</h3>
            <p className="text-muted-foreground mb-4">{mockCampusNews[0].content}</p>
            <div className="flex items-center gap-4 text-sm text-muted-foreground">
              <span>{mockCampusNews[0].date}</span>
              <span>By {mockCampusNews[0].author}</span>
            </div>
          </CardContent>
        </Card>

        {/* News Feed */}
        <div className="space-y-4">
          {mockCampusNews.map((news) => (
            <Card key={news.id} className="hover:shadow-md transition-shadow">
              <CardHeader>
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-2">
                      <span className={`px-2 py-1 text-xs rounded-full font-medium ${
                        news.category === 'event' 
                          ? 'bg-blue-100 dark:bg-blue-950 text-blue-700 dark:text-blue-400' 
                          : 'bg-purple-100 dark:bg-purple-950 text-purple-700 dark:text-purple-400'
                      }`}>
                        {news.category === 'event' ? '📅 Event' : '📢 Announcement'}
                      </span>
                    </div>
                    <h3 className="text-lg font-bold">{news.title}</h3>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground mb-4">{news.content}</p>
                
                <div className="flex items-center gap-4 text-sm text-muted-foreground mb-4">
                  <span className="flex items-center gap-1">
                    <Calendar className="h-4 w-4" />
                    {news.date}
                  </span>
                  <span className="flex items-center gap-1">
                    <User className="h-4 w-4" />
                    {news.author}
                  </span>
                </div>

                <div className="flex items-center gap-4 pt-4 border-t">
                  <Button variant="ghost" size="sm" className="gap-2">
                    <Heart className="h-4 w-4" />
                    Like
                  </Button>
                  <Button variant="ghost" size="sm" className="gap-2">
                    <MessageSquare className="h-4 w-4" />
                    Comment
                  </Button>
                  <Button variant="ghost" size="sm" className="gap-2">
                    <Share2 className="h-4 w-4" />
                    Share
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </DashboardLayout>
  )
}
