"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  Users,
  Car,
  Wrench,
  Kanban,
  FileText,
  Calendar,
  DollarSign,
  Wallet,
  Receipt,
  FileSpreadsheet,
  ShoppingCart,
  Package,
  Hammer,
  Truck,
  ClipboardList,
  HeartHandshake,
  MessageSquare,
  BarChart3,
  TrendingUp,
  Scale,
  Star,
  FileSignature,
  Terminal,
  Settings,
  Bell,
  ChevronLeft,
  ChevronRight,
  User,
} from "lucide-react";
import { navigationGroups } from "@/config/navigation";

const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  LayoutDashboard,
  Users,
  Car,
  Wrench,
  Kanban,
  FileText,
  Calendar,
  DollarSign,
  Wallet,
  Receipt,
  FileSpreadsheet,
  ShoppingCart,
  Package,
  Hammer,
  Truck,
  ClipboardList,
  HeartHandshake,
  MessageSquare,
  BarChart3,
  TrendingUp,
  Scale,
  Star,
  FileSignature,
  Terminal,
  Settings,
};

export function ErpShell({ children }: { children: React.ReactNode }) {
  const [collapsed, setCollapsed] = useState(false);
  const pathname = usePathname();

  return (
    <div className="flex h-screen bg-slate-50 text-slate-900">
      {/* Sidebar */}
      <aside
        className={`${
          collapsed ? "w-16" : "w-64"
        } flex flex-col border-r border-slate-200 bg-white transition-all duration-200`}
      >
        <div className="flex h-14 items-center justify-between border-b border-slate-200 px-4">
          {!collapsed && (
            <span className="text-lg font-bold tracking-tight text-blue-600">
              OficinaOS
            </span>
          )}
          <button
            onClick={() => setCollapsed(!collapsed)}
            className="rounded-md p-1.5 text-slate-500 hover:bg-slate-100"
            title={collapsed ? "Expandir menu" : "Recolher menu"}
          >
            {collapsed ? (
              <ChevronRight className="h-4 w-4" />
            ) : (
              <ChevronLeft className="h-4 w-4" />
            )}
          </button>
        </div>

        <nav className="flex-1 overflow-y-auto px-2 py-3 space-y-4">
          {navigationGroups.map((group) => (
            <div key={group.label}>
              {!collapsed && (
                <div className="px-3 pb-1 text-[11px] font-semibold uppercase tracking-wider text-slate-400">
                  {group.label}
                </div>
              )}
              <ul className="space-y-0.5">
                {group.items.map((item) => {
                  const Icon = iconMap[item.iconName] ?? LayoutDashboard;
                  const active = pathname === item.href;
                  return (
                    <li key={item.href}>
                      <Link
                        href={item.href}
                        className={`flex items-center gap-3 rounded-md px-3 py-2 text-sm font-medium transition-colors ${
                          active
                            ? "bg-blue-50 text-blue-600"
                            : "text-slate-600 hover:bg-slate-100 hover:text-slate-900"
                        }`}
                        title={collapsed ? item.title : undefined}
                      >
                        <Icon className="h-4 w-4 shrink-0" />
                        {!collapsed && <span>{item.title}</span>}
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </div>
          ))}
        </nav>
      </aside>

      {/* Main area */}
      <div className="flex flex-1 flex-col overflow-hidden">
        {/* Topbar */}
        <header className="flex h-14 items-center justify-between border-b border-slate-200 bg-white px-6">
          <div className="text-sm text-slate-500">
            Empresa: <strong className="text-slate-800">Oficina Matriz</strong>
          </div>

          <div className="flex items-center gap-3">
            <button
              className="relative rounded-full p-2 text-slate-500 hover:bg-slate-100"
              title="Messenger"
            >
              <MessageSquare className="h-4 w-4" />
            </button>
            <button
              className="relative rounded-full p-2 text-slate-500 hover:bg-slate-100"
              title="Notificações"
            >
              <Bell className="h-4 w-4" />
              <span className="absolute right-1.5 top-1.5 h-2 w-2 rounded-full bg-red-500" />
            </button>
            <div className="flex items-center gap-2 rounded-full border border-slate-200 px-3 py-1 text-sm font-medium text-slate-700">
              <User className="h-4 w-4 text-blue-600" />
              <span>ADMINISTRADOR</span>
            </div>
          </div>
        </header>

        {/* Page Content */}
        <main className="flex-1 overflow-y-auto p-6">{children}</main>
      </div>
    </div>
  );
}
