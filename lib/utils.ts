import { clsx, type ClassValue } from "clsx"
import { twMerge } from "tailwind-merge"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export function formatDate(date: Date | string | null) {
  if (!date) return '-'
  const d = new Date(date)
  return d.toLocaleString('zh-CN', {
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit'
  })
}

export function formatDuration(ms: number | null) {
  if (!ms) return '-'
  if (ms < 1000) return `${ms}ms`
  if (ms < 60000) return `${(ms / 1000).toFixed(1)}s`
  return `${(ms / 60000).toFixed(1)}min`
}

export function getStatusColor(status: string) {
  switch (status) {
    case 'SUCCESS':
    case 'ACTIVE':
      return 'bg-green-500'
    case 'FAILED':
    case 'ERROR':
      return 'bg-red-500'
    case 'WARNING':
    case 'PAUSED':
      return 'bg-yellow-500'
    case 'RUNNING':
      return 'bg-blue-500 animate-pulse'
    default:
      return 'bg-gray-400'
  }
}

export function getStatusText(status: string) {
  const map: Record<string, string> = {
    'SUCCESS': '成功',
    'FAILED': '失败',
    'RUNNING': '运行中',
    'TIMEOUT': '超时',
    'ACTIVE': '启用',
    'PAUSED': '暂停',
    'DISABLED': '禁用',
    'UNREAD': '未读',
    'READ': '已读',
    'RESOLVED': '已解决'
  }
  return map[status] || status
}
