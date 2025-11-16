"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { AlertCircle, CheckCircle2, Clock } from "lucide-react"
import { format, isPast, isToday, isTomorrow, differenceInDays } from "date-fns"

// Mock data - will be replaced with real data from API
const deadlines = [
  {
    id: "1",
    title: "Submit Q4 Budget Report",
    pillar: "Business & Economic Advancement",
    dueDate: new Date(Date.now() + 1000 * 60 * 60 * 24), // tomorrow
    isCompleted: false,
  },
  {
    id: "2",
    title: "Finalize Workshop Materials",
    pillar: "Education and Development",
    dueDate: new Date(Date.now() + 1000 * 60 * 60 * 24 * 2), // 2 days
    isCompleted: false,
  },
  {
    id: "3",
    title: "Community Survey Analysis",
    pillar: "Justice and Equity",
    dueDate: new Date(Date.now() + 1000 * 60 * 60 * 24 * 3), // 3 days
    isCompleted: false,
  },
  {
    id: "4",
    title: "Mental Health Resources Guide",
    pillar: "Health and Wellness",
    dueDate: new Date(Date.now() + 1000 * 60 * 60 * 24 * 5), // 5 days
    isCompleted: false,
  },
  {
    id: "5",
    title: "Art Exhibition Proposal",
    pillar: "Creative & Cultural Impact",
    dueDate: new Date(Date.now() + 1000 * 60 * 60 * 24 * 7), // 7 days
    isCompleted: true,
  },
]

function getDeadlineStatus(dueDate: Date, isCompleted: boolean) {
  if (isCompleted) {
    return { label: "Completed", variant: "secondary" as const, icon: CheckCircle2, color: "text-green-600" }
  }

  if (isPast(dueDate)) {
    return { label: "Overdue", variant: "destructive" as const, icon: AlertCircle, color: "text-red-600" }
  }

  if (isToday(dueDate)) {
    return { label: "Due Today", variant: "destructive" as const, icon: Clock, color: "text-orange-600" }
  }

  if (isTomorrow(dueDate)) {
    return { label: "Due Tomorrow", variant: "default" as const, icon: Clock, color: "text-yellow-600" }
  }

  const daysUntil = differenceInDays(dueDate, new Date())
  return { label: `${daysUntil} days left`, variant: "outline" as const, icon: Clock, color: "text-blue-600" }
}

export function UpcomingDeadlines() {
  return (
    <Card>
      <CardHeader>
        <div className="flex items-center justify-between">
          <div>
            <CardTitle>Upcoming Deadlines</CardTitle>
            <CardDescription>Important dates across all pillars</CardDescription>
          </div>
          <AlertCircle className="h-5 w-5 text-muted-foreground" />
        </div>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {deadlines.map((deadline) => {
            const status = getDeadlineStatus(deadline.dueDate, deadline.isCompleted)
            const StatusIcon = status.icon

            return (
              <div
                key={deadline.id}
                className="flex items-start justify-between rounded-lg border p-3 transition-colors hover:bg-accent"
              >
                <div className="flex-1 space-y-1">
                  <div className="flex items-center gap-2">
                    <StatusIcon className={`h-4 w-4 ${status.color}`} />
                    <h4 className="font-medium text-sm">{deadline.title}</h4>
                  </div>
                  <p className="text-xs text-muted-foreground">{deadline.pillar}</p>
                  <p className="text-xs text-muted-foreground">
                    {format(deadline.dueDate, "MMM dd, yyyy")}
                  </p>
                </div>
                <Badge variant={status.variant} className="text-xs">
                  {status.label}
                </Badge>
              </div>
            )
          })}
        </div>
      </CardContent>
    </Card>
  )
}
