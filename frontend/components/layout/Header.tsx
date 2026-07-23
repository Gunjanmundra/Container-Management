"use client";

import { Bell, ChevronDown } from "lucide-react";

export default function Header() {
  return (
    <header className="sticky top-0 z-20 flex h-16 items-center justify-between border-b border-gray-200 bg-white px-6">
      {/* Left */}
      <div>
        <h1 className="text-lg font-semibold text-gray-900">
          Dashboard
        </h1>

        <p className="text-xs text-gray-500">
          Container Management System
        </p>
      </div>

      {/* Right */}
      <div className="flex items-center gap-4">
        <button className="relative rounded-lg p-2 text-gray-600 hover:bg-gray-100">
          <Bell size={20} />

          <span className="absolute right-2 top-2 h-2 w-2 rounded-full bg-red-500"></span>
        </button>

        <button className="flex items-center gap-3 rounded-lg px-2 py-1 hover:bg-gray-100">
          <div className="flex h-10 w-10 items-center justify-center rounded-full bg-blue-600 font-semibold text-white">
            G
          </div>

          <div className="hidden text-left lg:block">
            <p className="text-sm font-semibold text-gray-900">
              Gunjan
            </p>

            <p className="text-xs text-gray-500">
              Administrator
            </p>
          </div>

          <ChevronDown
            size={16}
            className="text-gray-500"
          />
        </button>
      </div>
    </header>
  );
}