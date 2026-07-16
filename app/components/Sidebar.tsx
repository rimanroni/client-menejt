"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  FiHome,
  FiUsers,
  FiUserPlus,
  FiDollarSign,
  FiBarChart2,
  FiSettings,
  FiGlobe,
} from "react-icons/fi";

const menus = [
  {
    name: "Dashboard",
    href: "/dashboard",
    icon: FiHome,
  },
  {
    name: "All Clients",
    href: "/clients",
    icon: FiUsers,
  },
  {
    name: "Add Client",
    href: "/add-client",
    icon: FiUserPlus,
  },
  {
    name: "Payments",
    href: "/payments",
    icon: FiDollarSign,
  },
  {
    name: "Hosting Renewals",
    href: "/hosting-renewals",
    icon: FiGlobe,
  },
  {
    name: "Reports",
    href: "/reports",
    icon: FiBarChart2,
  },
  {
    name: "Settings",
    href: "/settings",
    icon: FiSettings,
  },
];

export default function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="w-72 min-h-screen border-r border-slate-800 bg-slate-900">
      <div className="border-b border-slate-800 p-6">
        <h1 className="text-2xl font-bold text-white">
          Order Manager
        </h1>

        <p className="mt-1 text-sm text-slate-400">
          Agency Dashboard
        </p>
      </div>

      <nav className="space-y-2 p-4">
        {menus.map((item) => {
          const Icon = item.icon;
          const active = pathname === item.href;

          return (
            <Link
              key={item.href}
              href={item.href}
              className={`flex items-center gap-3 rounded-xl px-4 py-3 transition ${
                active
                  ? "bg-blue-600 text-white"
                  : "text-slate-300 hover:bg-slate-800"
              }`}
            >
              <Icon size={20} />
              <span>{item.name}</span>
            </Link>
          );
        })}
      </nav>
    </aside>
  );
}