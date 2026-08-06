"use client";

import { ChevronLeft, ChevronRight } from "lucide-react";

export default function ContainerPagination() {
  return (
    <div className="flex flex-col gap-4 rounded-b-xl border-t border-gray-200 bg-gray-50 px-4 py-4 sm:px-6 lg:flex-row lg:items-center lg:justify-between">
      <p className="text-center text-sm text-gray-600 lg:text-left">
        Showing{" "}
        <span className="font-semibold text-gray-900">1–5</span> of{" "}
        <span className="font-semibold text-gray-900">156</span> containers
      </p>

      <div className="flex items-center justify-between lg:justify-end">
        <button
          disabled
          className="flex items-center gap-2 rounded-lg border border-gray-200 bg-white px-3 py-2 text-sm text-gray-400 shadow-sm"
        >
          <ChevronLeft size={16} />
          Previous
        </button>

        <div className="hidden items-center gap-2 md:flex">
          <button className="flex h-9 w-9 items-center justify-center rounded-lg bg-blue-600 text-sm font-semibold text-white">
            1
          </button>

          <button className="flex h-9 w-9 items-center justify-center rounded-lg border border-gray-200 bg-white text-sm">
            2
          </button>

          <button className="flex h-9 w-9 items-center justify-center rounded-lg border border-gray-200 bg-white text-sm">
            3
          </button>

          <span className="text-gray-400">...</span>

          <button className="flex h-9 w-9 items-center justify-center rounded-lg border border-gray-200 bg-white text-sm">
            32
          </button>
        </div>

        <button className="flex items-center gap-2 rounded-lg bg-blue-600 px-3 py-2 text-sm text-white hover:bg-blue-700">
          Next
          <ChevronRight size={16} />
        </button>
      </div>
    </div>
  );
}