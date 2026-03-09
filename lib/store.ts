import { create } from 'zustand'
import { Task, TaskLog, Alert } from '@prisma/client'

interface DashboardState {
  tasks: Task[]
  logs: TaskLog[]
  alerts: Alert[]
  isLoading: boolean
  selectedTask: Task | null
  
  // Actions
  setTasks: (tasks: Task[]) => void
  setLogs: (logs: TaskLog[]) => void
  setAlerts: (alerts: Alert[]) => void
  setLoading: (loading: boolean) => void
  setSelectedTask: (task: Task | null) => void
  
  // Computed
  totalTasks: () => number
  activeTasks: () => number
  failedTasks: () => number
  unreadAlerts: () => number
  successRate: () => number
}

export const useDashboardStore = create<DashboardState>((set, get) => ({
  tasks: [],
  logs: [],
  alerts: [],
  isLoading: false,
  selectedTask: null,
  
  setTasks: (tasks) => set({ tasks }),
  setLogs: (logs) => set({ logs }),
  setAlerts: (alerts) => set({ alerts }),
  setLoading: (loading) => set({ isLoading: loading }),
  setSelectedTask: (task) => set({ selectedTask: task }),
  
  totalTasks: () => get().tasks.length,
  activeTasks: () => get().tasks.filter(t => t.status === 'ACTIVE').length,
  failedTasks: () => get().tasks.filter(t => t.lastStatus === 'FAILED').length,
  unreadAlerts: () => get().alerts.filter(a => a.status === 'UNREAD').length,
  successRate: () => {
    const tasks = get().tasks
    if (tasks.length === 0) return 0
    const totalRuns = tasks.reduce((sum, t) => sum + t.runCount, 0)
    const totalSuccess = tasks.reduce((sum, t) => sum + t.successCount, 0)
    return totalRuns > 0 ? Math.round((totalSuccess / totalRuns) * 100) : 0
  }
}))
