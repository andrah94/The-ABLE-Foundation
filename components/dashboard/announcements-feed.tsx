"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Megaphone, Pin, Plus } from "lucide-react"
import { formatDistanceToNow } from "date-fns"

// Mock data - will be replaced with real data from API
const announcements = [
  {
    id: "1",
    title: "All-Hands Meeting - December 15th",
    content: "Join us for our quarterly all-hands meeting to review progress across all pillars.",
    pillar: "All Pillars",
    isPinned: true,
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 24), // 1 day ago
  },
  {
    id: "2",
    title: "Program Milestone Deadline",
    content: "Please submit your Q4 program milestones by end of this week.",
    pillar: "All Pillars",
    isPinned: true,
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 48), // 2 days ago
  },
  {
    id: "3",
    title: "New Partnership Opportunity",
    content: "Exciting news! We've partnered with the Community Foundation for expanded resources.",
    pillar: "Business & Economic Advancement",
    isPinned: false,
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 72), // 3 days ago
  },
  {
    id: "4",
    title: "Workshop Resources Available",
    content: "Training materials from last week's leadership workshop are now available.",
    pillar: "Education and Development",
    isPinned: false,
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 120), // 5 days ago
  },
]

export function AnnouncementsFeed() {
  return (
    <Card>
      <CardHeader>
        <div className="flex items-center justify-between">
          <div>
            <CardTitle>Announcements</CardTitle>
            <CardDescription>Important updates and news</CardDescription>
          </div>
          <Button size="sm" variant="outline">
            <Plus className="mr-2 h-4 w-4" />
            New
          </Button>
        </div>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {announcements.map((announcement) => (
            <div
              key={announcement.id}
              className="rounded-lg border p-4 transition-colors hover:bg-accent"
            >
              <div className="flex items-start justify-between">
                <div className="flex-1 space-y-2">
                  <div className="flex items-center gap-2">
                    {announcement.isPinned && (
                      <Pin className="h-4 w-4 text-primary" />
                    )}
                    <h4 className="font-semibold text-sm">{announcement.title}</h4>
                  </div>
                  <p className="text-sm text-muted-foreground">
                    {announcement.content}
                  </p>
                  <div className="flex items-center gap-2">
                    <Badge variant="secondary" className="text-xs">
                      {announcement.pillar}
                    </Badge>
                    <span className="text-xs text-muted-foreground">
                      {formatDistanceToNow(announcement.createdAt, { addSuffix: true })}
                    </span>
                  </div>
                </div>
                <Megaphone className="h-4 w-4 text-muted-foreground flex-shrink-0 ml-2" />
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}
