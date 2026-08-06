"use client";

import { useState } from "react";
import Sidebar from "./side-bar";
import MobileHeader from "./mobile-header";

interface DashboardLayoutProps {
  children: React.ReactNode;
}

export default function DashboardLayout({
  children,
}: DashboardLayoutProps) {
  // Desktop collapse
  const [collapsed, setCollapsed] = useState(false);

  // Mobile drawer
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <div className="min-h-screen bg-gray-50">
      <Sidebar
        collapsed={collapsed}
        setCollapsed={setCollapsed}
        mobileOpen={mobileOpen}
        setMobileOpen={setMobileOpen}
      />

      <div
        className={`flex min-h-screen flex-col transition-all duration-300
          ${collapsed ? "lg:ml-20" : "lg:ml-72"}
        `}
      >
        <MobileHeader onMenuClick={() => setMobileOpen(true)} />

        <main className="flex-1 p-6">
          {children}
        </main>
      </div>
    </div>
  );
}