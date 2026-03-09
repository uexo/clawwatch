'use client'

import { useDashboardStore } from '@/lib/store'
import { AlertTriangle, Info, XCircle } from 'lucide-react'
import { formatDate } from '@/lib/utils'

export function AlertList() {
  const { alerts } = useDashboardStore()

  const getIcon = (type: string) => {
    switch (type) {
      case 'ERROR':
        return <XCircle className="w-5 h-5 text-red-500" />
      case 'WARNING':
        return <AlertTriangle className="w-5 h-5 text-yellow-500" />
      default:
        return <Info className="w-5 h-5 text-blue-500" />
    }
  }

  return (
    <div className="bg-white rounded-lg shadow">
      <div className="px-6 py-4 border-b border-gray-200 flex justify-between items-center">
        <h3 className="text-lg font-semibold">最新告警</h3>
        <a href="/alerts" className="text-sm text-claw-600 hover:text-claw-700">
          查看全部 →
        </a>
      </div>
      <div className="divide-y divide-gray-200">
        {alerts.length === 0 ? (
          <div className="px-6 py-8 text-center text-gray-500">
            暂无告警
          </div>
        ) : (
          alerts.map((alert) => (
            <div key={alert.id} className="px-6 py-4">
              <div className="flex items-start space-x-3">
                {getIcon(alert.type)}
                <div className="flex-1">
                  <p className="text-sm font-medium text-gray-900">{alert.title}</p>
                  <p className="text-sm text-gray-600 mt-1">{alert.message}</p>
                  <p className="text-xs text-gray-400 mt-2">{formatDate(alert.createdAt)}</p>
                </div>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  )
}
