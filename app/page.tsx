import { DashboardLayout } from "@/components/dashboard/dashboard-layout"
import { PillarOverview } from "@/components/dashboard/pillar-overview"
import { RecentMessages } from "@/components/dashboard/recent-messages"
import { UpcomingDeadlines } from "@/components/dashboard/upcoming-deadlines"
import { MilestonesProgress } from "@/components/dashboard/milestones-progress"
import { AnnouncementsFeed } from "@/components/dashboard/announcements-feed"

export default function DashboardPage() {
  return (
    <DashboardLayout>
      <div className="flex flex-col gap-6">
        {/* Header */}
        <div className="flex flex-col gap-2">
          <h1 className="text-3xl font-bold tracking-tight">PILLAR Cohort Dashboard</h1>
          <p className="text-muted-foreground">
            Preparing Inspiring Leaders through Learning, Action, and Results
          </p>
        </div>

        {/* Pillar Overview - 5 Pillar Cards */}
        <PillarOverview />

        {/* Main Grid Layout */}
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-7">
          {/* Recent Messages - 4 cols */}
          <div className="lg:col-span-4">
            <RecentMessages />
          </div>

          {/* Announcements - 3 cols */}
          <div className="lg:col-span-3">
            <AnnouncementsFeed />
          </div>
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          {/* Milestones Progress */}
          <MilestonesProgress />

          {/* Upcoming Deadlines */}
          <UpcomingDeadlines />
        </div>
      </div>
    </DashboardLayout>
  )
}
