'use client'

import { ClawWatchLogo } from './Logo'

export function Navbar() {
  return (
    <nav className="bg-white shadow-sm border-b border-gray-200 fixed w-full z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16">
          <div className="flex items-center">
            <ClawWatchLogo />
            <span className="ml-2 text-xl font-bold text-gray-900">ClawWatch</span>
          </div>
          <div className="flex items-center space-x-4">
            <button className="text-gray-500 hover:text-gray-700">
              设置
            </button>
            <div className="w-8 h-8 bg-claw-600 rounded-full flex items-center justify-center text-white text-sm">
              A
            </div>
          </div>
        </div>
      </div>
    </nav>
  )
}
