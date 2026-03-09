'use client'

import { useDashboardStore } from '@/lib/store'
import { Activity, CheckCircle, AlertTriangle, Bell } from 'lucide-react'

export function StatsCards() {
  const { totalTasks, activeTasks, failedTasks, unreadAlerts, successRate } = useDashboardStore()

  const stats = [
    {
      title: '总任务数',
      value: totalTasks(),
      icon: Activity,
      color: 'bg-blue-500',
      textColor: 'text-blue-600'
    },
    {
      title: '运行中',
      value: activeTasks(),
      icon: CheckCircle,
      color: 'bg-green-500',
      textColor: 'text-green-600'
    },
    {
      title: '失败任务',
      value: failedTasks(),
      icon: AlertTriangle,
      color: 'bg-red-500',
      textColor: 'text-red-600'
    },
    {
      title: '未读告警',
      value: unreadAlerts(),
      icon: Bell,
      color: 'bg-yellow-500',
      textColor: 'text-yellow-600'
    }
  ]

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
      {stats.map((stat, index) => (
        <div key={index} className="bg-white rounded-lg shadow p-6">
          <div className="flex items-center">
            <div className={`${stat.color} rounded-lg p-3`}>
              <stat.icon className="w-6 h-6 text-white" />
            </div>
            <div className="ml-4">
              <p className="text-sm text-gray-500">{stat.title}</p>
              <p className={`text-2xl font-bold ${stat.textColor}`}>{stat.value}</p>
            </div>
          </div>
        </div>
      ))}
    </div>
  )
}
