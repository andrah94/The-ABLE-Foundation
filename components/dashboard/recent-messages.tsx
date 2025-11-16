"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { MessageSquare } from "lucide-react"
import { formatDistanceToNow } from "date-fns"

// Mock data - will be replaced with real data from API
const recentMessages = [
  {
    id: "1",
    pillar: "Justice and Equity",
    pillarColor: "bg-blue-500",
    sender: "Sarah Johnson",
    content: "Just completed the community outreach survey. We have 45 responses so far!",
    timestamp: new Date(Date.now() - 1000 * 60 * 15), // 15 minutes ago
    isIncoming: true,
  },
  {
    id: "2",
    pillar: "Education and Development",
    pillarColor: "bg-purple-500",
    sender: "Michael Chen",
    content: "Meeting reminder: Program planning session tomorrow at 2 PM",
    timestamp: new Date(Date.now() - 1000 * 60 * 45), // 45 minutes ago
    isIncoming: true,
  },
  {
    id: "3",
    pillar: "Health and Wellness",
    pillarColor: "bg-red-500",
    sender: "Emma Williams",
    content: "Draft proposal for mental health awareness program is ready for review",
    timestamp: new Date(Date.now() - 1000 * 60 * 120), // 2 hours ago
    isIncoming: true,
  },
  {
    id: "4",
    pillar: "Business & Economic Advancement",
    pillarColor: "bg-green-500",
    sender: "David Martinez",
    content: "Connected with 3 potential partners for the entrepreneurship workshop",
    timestamp: new Date(Date.now() - 1000 * 60 * 180), // 3 hours ago
    isIncoming: true,
  },
  {
    id: "5",
    pillar: "Creative & Cultural Impact",
    pillarColor: "bg-orange-500",
    sender: "Lisa Anderson",
    content: "Art exhibition space confirmed for next month!",
    timestamp: new Date(Date.now() - 1000 * 60 * 240), // 4 hours ago
    isIncoming: true,
  },
]

export function RecentMessages() {
  return (
    <Card>
      <CardHeader>
        <div className="flex items-center justify-between">
          <div>
            <CardTitle>Recent WhatsApp Messages</CardTitle>
            <CardDescription>Latest messages from all pillar groups</CardDescription>
          </div>
          <MessageSquare className="h-5 w-5 text-muted-foreground" />
        </div>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {recentMessages.map((message) => (
            <div
              key={message.id}
              className="flex items-start space-x-4 rounded-lg border p-3 transition-colors hover:bg-accent"
            >
              <Avatar>
                <AvatarFallback className={message.pillarColor}>
                  {message.sender.split(' ').map(n => n[0]).join('')}
                </AvatarFallback>
              </Avatar>
              <div className="flex-1 space-y-1">
                <div className="flex items-center justify-between">
                  <p className="text-sm font-medium">{message.sender}</p>
                  <p className="text-xs text-muted-foreground">
                    {formatDistanceToNow(message.timestamp, { addSuffix: true })}
                  </p>
                </div>
                <Badge variant="outline" className="text-xs">
                  {message.pillar}
                </Badge>
                <p className="text-sm text-muted-foreground">{message.content}</p>
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}
