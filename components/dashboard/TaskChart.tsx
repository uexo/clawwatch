'use client'

import { useDashboardStore } from '@/lib/store'
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts'

export function TaskChart() {
  const { tasks } = useDashboardStore()

  const data = [
    { name: 'Cron任务', count: tasks.filter(t => t.type === 'CRON').length },
    { name: 'Heartbeat', count: tasks.filter(t => t.type === 'HEARTBEAT').length },
    { name: 'Agent', count: tasks.filter(t => t.type === 'AGENT').length },
    { name: '脚本', count: tasks.filter(t => t.type === 'SCRIPT').length }
  ]

  return (
    <div className="bg-white rounded-lg shadow p-6">
      <h3 className="text-lg font-semibold mb-4">任务类型分布</h3>
      <div className="h-64">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={data}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="name" />
            <YAxis />
            <Tooltip />
            <Bar dataKey="count" fill="#0ea5e9" />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  )
}
