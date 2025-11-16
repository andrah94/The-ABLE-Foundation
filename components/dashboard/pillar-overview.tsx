"use client"

import Link from "next/link"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import {
  Scale,
  Briefcase,
  GraduationCap,
  HeartPulse,
  Palette,
  Users
} from "lucide-react"

const pillars = [
  {
    id: "justice-equity",
    name: "Justice and Equity",
    icon: Scale,
    color: "bg-blue-500",
    memberCount: 4,
    activePrograms: 2,
  },
  {
    id: "business-economic",
    name: "Business & Economic Advancement",
    icon: Briefcase,
    color: "bg-green-500",
    memberCount: 4,
    activePrograms: 1,
  },
  {
    id: "education-development",
    name: "Education and Development",
    icon: GraduationCap,
    color: "bg-purple-500",
    memberCount: 4,
    activePrograms: 3,
  },
  {
    id: "health-wellness",
    name: "Health and Wellness",
    icon: HeartPulse,
    color: "bg-red-500",
    memberCount: 4,
    activePrograms: 1,
  },
  {
    id: "creative-cultural",
    name: "Creative & Cultural Impact",
    icon: Palette,
    color: "bg-orange-500",
    memberCount: 4,
    activePrograms: 2,
  },
]

export function PillarOverview() {
  return (
    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-5">
      {pillars.map((pillar) => {
        const Icon = pillar.icon
        return (
          <Link key={pillar.id} href={`/pillars/${pillar.id}`}>
            <Card className="transition-all hover:shadow-lg cursor-pointer">
              <CardHeader className="flex flex-row items-center justify-between pb-2 space-y-0">
                <CardTitle className="text-sm font-medium">
                  {pillar.name}
                </CardTitle>
                <div className={`p-2 rounded-lg ${pillar.color} bg-opacity-10`}>
                  <Icon className={`h-4 w-4 ${pillar.color.replace('bg-', 'text-')}`} />
                </div>
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  <div className="flex items-center text-sm text-muted-foreground">
                    <Users className="mr-2 h-4 w-4" />
                    {pillar.memberCount} members
                  </div>
                  <Badge variant="secondary">
                    {pillar.activePrograms} {pillar.activePrograms === 1 ? 'program' : 'programs'}
                  </Badge>
                </div>
              </CardContent>
            </Card>
          </Link>
        )
      })}
    </div>
  )
}
