"use client";

import { RotateCcw, Search } from "lucide-react";
import FilterButton from "@/components/ui/common/filter-button";
import Dropdown from "../ui/common/dropdown";

export default function ContainerToolbar() {
  return (
    <div className="mb-6 lg:mb-8">
      {/* Search */}
      <div className="relative">
        <Search
          size={18}
          className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-600"
        />

        <input
          type="text"
          placeholder="Search container no, booking no, company..."
          className="
          h-11 sm:h-12
          w-full
          rounded-xl
          border
          border-gray-200
          bg-gray-50
          pl-10 sm:pl-11
          pr-4
          text-sm sm:text-base
          outline-none
          transition-all
          text-gray-500
          placeholder:text-gray-500
          focus:border-blue-500
          focus:bg-white
          focus:ring-4
          focus:ring-blue-100
          "
        />
      </div>

      {/* Filters */}
      {/* Filters */}
      <div className="mt-5 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          <Dropdown
            label="Status"
            options={[
              "All Status",
              "In Transit",
              "Delivered",
              "Delayed",
              "Pending",
            ]}
          />

          <Dropdown
            label="Customer"
            options={["All Customers", "Amazon", "Flipkart", "Reliance"]}
          />
        </div>

        <button
          className="
            flex
            items-center
            gap-2
            self-start
            text-sm
            font-medium
            text-gray-500
            transition-colors
            hover:text-red-600
            lg:self-auto
            "
                >
          <RotateCcw size={16} />
          Reset Filters
        </button>
      </div>
    </div>
  );
}
