"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Target, CheckCircle2, Circle, Clock } from "lucide-react"

// Mock data - will be replaced with real data from API
const milestones = [
  {
    id: "1",
    title: "Community Survey Completion",
    pillar: "Justice and Equity",
    status: "IN_PROGRESS",
    progress: 75,
    dueDate: "Dec 20, 2024",
  },
  {
    id: "2",
    title: "Workshop Curriculum Development",
    pillar: "Education and Development",
    status: "IN_PROGRESS",
    progress: 60,
    dueDate: "Dec 18, 2024",
  },
  {
    id: "3",
    title: "Partner Outreach Campaign",
    pillar: "Business & Economic Advancement",
    status: "COMPLETED",
    progress: 100,
    dueDate: "Dec 10, 2024",
  },
  {
    id: "4",
    title: "Mental Health Resource Guide",
    pillar: "Health and Wellness",
    status: "IN_PROGRESS",
    progress: 40,
    dueDate: "Dec 22, 2024",
  },
  {
    id: "5",
    title: "Art Exhibition Planning",
    pillar: "Creative & Cultural Impact",
    status: "NOT_STARTED",
    progress: 0,
    dueDate: "Jan 5, 2025",
  },
]

const statusConfig = {
  NOT_STARTED: {
    label: "Not Started",
    icon: Circle,
    variant: "outline" as const,
  },
  IN_PROGRESS: {
    label: "In Progress",
    icon: Clock,
    variant: "default" as const,
  },
  COMPLETED: {
    label: "Completed",
    icon: CheckCircle2,
    variant: "secondary" as const,
  },
}

export function MilestonesProgress() {
  return (
    <Card>
      <CardHeader>
        <div className="flex items-center justify-between">
          <div>
            <CardTitle>Milestones Progress</CardTitle>
            <CardDescription>Track program milestones across pillars</CardDescription>
          </div>
          <Target className="h-5 w-5 text-muted-foreground" />
        </div>
      </CardHeader>
      <CardContent>
        <div className="space-y-6">
          {milestones.map((milestone) => {
            const StatusIcon = statusConfig[milestone.status as keyof typeof statusConfig].icon
            return (
              <div key={milestone.id} className="space-y-2">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <StatusIcon className="h-4 w-4" />
                    <h4 className="font-medium text-sm">{milestone.title}</h4>
                  </div>
                  <Badge
                    variant={statusConfig[milestone.status as keyof typeof statusConfig].variant}
                    className="text-xs"
                  >
                    {statusConfig[milestone.status as keyof typeof statusConfig].label}
                  </Badge>
                </div>
                <div className="flex items-center gap-2 text-xs text-muted-foreground">
                  <span>{milestone.pillar}</span>
                  <span>•</span>
                  <span>Due {milestone.dueDate}</span>
                </div>
                <Progress value={milestone.progress} className="h-2" />
                <p className="text-xs text-right text-muted-foreground">
                  {milestone.progress}% complete
                </p>
              </div>
            )
          })}
        </div>
      </CardContent>
    </Card>
  )
}
