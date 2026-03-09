'use client'

import { LayoutDashboard, List, Bell, Settings, FileText } from 'lucide-react'
import Link from 'next/link'

const menuItems = [
  { icon: LayoutDashboard, label: '仪表板', href: '/' },
  { icon: List, label: '任务管理', href: '/tasks' },
  { icon: Bell, label: '告警中心', href: '/alerts' },
  { icon: FileText, label: '日志查看', href: '/logs' },
  { icon: Settings, label: '系统设置', href: '/settings' }
]

export function Sidebar() {
  return (
    <aside className="fixed left-0 top-16 w-64 h-[calc(100vh-4rem)] bg-white border-r border-gray-200 overflow-y-auto">
      <nav className="p-4 space-y-1">
        {menuItems.map((item) => (
          <Link
            key={item.href}
            href={item.href}
            className="flex items-center px-4 py-3 text-gray-600 rounded-lg hover:bg-gray-50 hover:text-claw-600 transition-colors"
          >
            <item.icon className="w-5 h-5 mr-3" />
            {item.label}
          </Link>
        ))}
      </nav>
      
      <div className="absolute bottom-0 left-0 right-0 p-4 border-t border-gray-200">
        <div className="text-xs text-gray-400">
          <p>ClawWatch v1.0.0</p>
          <p className="mt-1">OpenClaw 自动化监控</p>
        </div>
      </div>
    </aside>
  )
}
