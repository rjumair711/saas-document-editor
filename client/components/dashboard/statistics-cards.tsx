'use client'

import { Card } from '@/components/ui/card'
import { Users, FileText, Zap, Edit3 } from 'lucide-react'

interface StatisticCardsProps {
  totalDocuments?: number
  activeUsers?: number
  liveEdits?: number
}

export function StatisticCards({
  totalDocuments = 6,
  activeUsers = 4,
  liveEdits = 3,
}: StatisticCardsProps) {
  const stats = [
    {
      title: 'Active Users',
      value: activeUsers,
      icon: Users,
      color: 'text-blue-500',
      bgColor: 'bg-blue-500/10',
    },
    {
      title: 'Total Documents',
      value: totalDocuments,
      icon: FileText,
      color: 'text-purple-500',
      bgColor: 'bg-purple-500/10',
    },
    {
      title: 'Live Sessions',
      value: liveEdits,
      icon: Zap,
      color: 'text-amber-500',
      bgColor: 'bg-amber-500/10',
    },
    {
      title: 'Edits Today',
      value: 47,
      icon: Edit3,
      color: 'text-pink-500',
      bgColor: 'bg-pink-500/10',
    },
  ]

  return (
    <div className="grid gap-4 grid-cols-1 sm:grid-cols-2 lg:grid-cols-4">
      {stats.map((stat) => {
        const Icon = stat.icon
        return (
          <Card
            key={stat.title}
            className="p-6 flex items-start justify-between"
          >
            <div className="space-y-2">
              <p className="text-sm text-muted-foreground">{stat.title}</p>
              <p className="text-3xl font-bold text-foreground">{stat.value}</p>
            </div>
            <div className={`${stat.bgColor} rounded-lg p-3`}>
              <Icon className={`h-5 w-5 ${stat.color}`} />
            </div>
          </Card>
        )
      })}
    </div>
  )
}
