"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  Package,
  Truck,
  FileText,
  Users,
  Settings,
  LogOut,
  PanelLeftClose,
  PanelLeftOpen,
  X,
} from "lucide-react";

const menuItems = [
  {
    title: "Dashboard",
    href: "/dashboard",
    icon: LayoutDashboard,
  },
  {
    title: "Sales Contracts",
    href: "/sales-contracts",
    icon: FileText,
  },
  {
    title: "Containers",
    href: "/containers",
    icon: Package,
  },
  {
    title: "Tracking",
    href: "/tracking",
    icon: Truck,
  },
  {
    title: "Documents",
    href: "/documents",
    icon: FileText,
  },
  {
    title: "Users",
    href: "/users",
    icon: Users,
  },
  {
    title: "Settings",
    href: "/settings",
    icon: Settings,
  },
];

interface SidebarProps {
  collapsed: boolean;
  setCollapsed: React.Dispatch<React.SetStateAction<boolean>>;

  mobileOpen: boolean;
  setMobileOpen: React.Dispatch<React.SetStateAction<boolean>>;
}

export default function Sidebar({
  collapsed,
  setCollapsed,
  mobileOpen,
  setMobileOpen,
}: SidebarProps) {
  const pathname = usePathname();

  const closeMobileMenu = () => {
    if (window.innerWidth < 1024) {
      setMobileOpen(false);
    }
  };

  return (
    <>
      {/* Mobile Overlay */}
      {mobileOpen && (
        <div
          className="fixed inset-0 z-40 bg-black/40 lg:hidden"
          onClick={() => setMobileOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside
        className={`
          fixed
          top-0
          left-0
          z-50
          flex
          h-screen
          flex-col
          border-r
          border-gray-200
          bg-white
          shadow-lg
          transition-all
          duration-300

          ${
            mobileOpen
              ? "translate-x-0"
              : "-translate-x-full"
          }

          lg:translate-x-0

          ${collapsed ? "lg:w-20" : "lg:w-72"}

          w-72
        `}
      >
        {/* Header */}
        <div className="flex items-center justify-between border-b border-gray-200 px-5 py-6">
          {!collapsed && (
            <h1 className="text-lg font-bold text-blue-600">
              Container Management
            </h1>
          )}

          {/* Mobile Close */}
          <button
            onClick={() => setMobileOpen(false)}
            className="rounded-lg p-2 hover:bg-gray-100 lg:hidden"
          >
            <X size={20} />
          </button>

          {/* Desktop Collapse */}
          <button
            onClick={() => setCollapsed(!collapsed)}
            className="hidden rounded-lg p-2 hover:bg-gray-100 lg:block"
          >
            {collapsed ? (
              <PanelLeftOpen size={20} />
            ) : (
              <PanelLeftClose size={20} />
            )}
          </button>
        </div>

        {/* Navigation */}
        <nav className="flex-1 px-3 py-6">
          <ul className="space-y-2">
            {menuItems.map((item) => {
              const Icon = item.icon;

              const isActive =
                pathname === item.href;

              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    onClick={closeMobileMenu}
                    className={`
                      flex
                      items-center
                      rounded-xl
                      px-4
                      py-3
                      text-sm
                      font-medium
                      transition-all

                      ${
                        collapsed
                          ? "justify-center"
                          : "gap-3"
                      }

                      ${
                        isActive
                          ? "bg-blue-100 text-blue-700"
                          : "text-gray-600 hover:bg-gray-100 hover:text-gray-900"
                      }
                    `}
                  >
                    <Icon size={20} />

                    {!collapsed && (
                      <span>{item.title}</span>
                    )}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>

        {/* Profile */}
        <div className="border-t border-gray-200 p-4">
          <div
            className={`mb-4 flex items-center ${
              collapsed
                ? "justify-center"
                : "gap-3"
            }`}
          >
            <div className="flex h-11 w-11 items-center justify-center rounded-full bg-blue-600 text-white font-semibold">
              G
            </div>

            {!collapsed && (
              <div>
                <p className="text-sm font-semibold">
                  Gunjan Mundra
                </p>

                <p className="text-xs text-gray-500">
                  Senior Software Engineer
                </p>
              </div>
            )}
          </div>

          <button
            className={`flex w-full items-center rounded-xl px-4 py-3 text-red-600 hover:bg-red-50 ${
              collapsed
                ? "justify-center"
                : "gap-3"
            }`}
          >
            <LogOut size={20} />

            {!collapsed && (
              <span>Logout</span>
            )}
          </button>
        </div>
      </aside>
    </>
  );
}