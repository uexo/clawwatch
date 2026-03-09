'use client'

import { useEffect } from 'react'
import { useDashboardStore } from '@/lib/store'
import { StatsCards } from '@/components/dashboard/StatsCards'
import { TaskChart } from '@/components/dashboard/TaskChart'
import { RecentLogs } from '@/components/dashboard/RecentLogs'
import { AlertList } from '@/components/dashboard/AlertList'
import { Navbar } from '@/components/layout/Navbar'
import { Sidebar } from '@/components/layout/Sidebar'

export default function DashboardPage() {
  const { setTasks, setLogs, setAlerts, setLoading } = useDashboardStore()

  useEffect(() => {
    fetchData()
    const interval = setInterval(fetchData, 30000) // 每30秒刷新
    return () => clearInterval(interval)
  }, [])

  const fetchData = async () => {
    setLoading(true)
    try {
      const [tasksRes, logsRes, alertsRes] = await Promise.all([
        fetch('/api/tasks'),
        fetch('/api/logs?limit=10'),
        fetch('/api/alerts?limit=5')
      ])
      
      if (tasksRes.ok) setTasks(await tasksRes.json())
      if (logsRes.ok) setLogs(await logsRes.json())
      if (alertsRes.ok) setAlerts(await alertsRes.json())
    } catch (error) {
      console.error('Failed to fetch data:', error)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      <div className="flex">
        <Sidebar />
        <main className="flex-1 p-6 ml-64">
          <div className="mb-6">
            <h1 className="text-2xl font-bold text-gray-900">仪表板</h1>
            <p className="text-gray-500">实时监控 OpenClaw 自动化任务状态</p>
          </div>

          <StatsCards />

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mt-6">
            <TaskChart />
            <AlertList />
          </div>

          <div className="mt-6">
            <RecentLogs />
          </div>
        </main>
      </div>
    </div>
  )
}
