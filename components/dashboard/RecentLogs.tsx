'use client'

import { useDashboardStore } from '@/lib/store'
import { formatDate, getStatusColor, getStatusText } from '@/lib/utils'

export function RecentLogs() {
  const { logs } = useDashboardStore()

  return (
    <div className="bg-white rounded-lg shadow">
      <div className="px-6 py-4 border-b border-gray-200">
        <h3 className="text-lg font-semibold">最近执行记录</h3>
      </div>
      <div className="divide-y divide-gray-200">
        {logs.length === 0 ? (
          <div className="px-6 py-8 text-center text-gray-500">
            暂无执行记录
          </div>
        ) : (
          logs.map((log) => (
            <div key={log.id} className="px-6 py-4 flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <div className={`w-2 h-2 rounded-full ${getStatusColor(log.status)}`} />
                <div>
                  <p className="text-sm font-medium text-gray-900">
                    {log.message || getStatusText(log.status)}
                  </p>
                  <p className="text-xs text-gray-500">{formatDate(log.createdAt)}</p>
                </div>
              </div>
              <span className="text-xs text-gray-500">
                {getStatusText(log.status)}
              </span>
            </div>
          ))
        )}
      </div>
    </div>
  )
}
