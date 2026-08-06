"use client";

import { Menu } from "lucide-react";

interface MobileHeaderProps {
  onMenuClick: () => void;
}

export default function MobileHeader({
  onMenuClick,
}: MobileHeaderProps) {
  return (
    <header className="sticky top-0 z-30 flex h-16 items-center justify-between border-b bg-white px-4 lg:hidden">
      <button
        onClick={onMenuClick}
        className="rounded-lg p-2 hover:bg-gray-100"
      >
        <Menu size={22} />
      </button>

      {/* <h1 className="font-semibold text-blue-600">
        Container Management
      </h1> */}

      <div className="w-10" />
    </header>
  );
}