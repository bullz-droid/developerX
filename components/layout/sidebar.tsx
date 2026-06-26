"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import {
  LayoutDashboard,
  FolderOpen,
  CheckSquare,
  HardHat,
  DollarSign,
  Users,
  BarChart3,
  Sparkles,
  Package,
  MessageSquare,
  Settings,
  ChevronLeft,
  ChevronRight,
  Building2,
  Zap,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { useUIStore } from "@/store/ui";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { useAuthStore } from "@/store/auth";
import { getInitials } from "@/lib/utils";

const navItems = [
  {
    label: "Dashboard",
    href: "/dashboard",
    icon: LayoutDashboard,
  },
  {
    label: "Projects",
    href: "/projects",
    icon: FolderOpen,
    badge: null,
  },
  {
    label: "Tasks",
    href: "/tasks",
    icon: CheckSquare,
  },
  {
    label: "Site Ops",
    href: "/site",
    icon: HardHat,
  },
  {
    label: "Finance",
    href: "/finance",
    icon: DollarSign,
  },
  {
    label: "Clients",
    href: "/clients",
    icon: Users,
  },
  {
    label: "Inventory",
    href: "/inventory",
    icon: Package,
  },
  {
    label: "Chat",
    href: "/communications",
    icon: MessageSquare,
  },
  {
    label: "Analytics",
    href: "/analytics",
    icon: BarChart3,
  },
  {
    label: "AI Copilot",
    href: "/ai",
    icon: Sparkles,
    highlight: true,
  },
];

const bottomItems = [
  { label: "Settings", href: "/settings", icon: Settings },
];

export function Sidebar() {
  const pathname = usePathname();
  const { sidebarOpen, toggleSidebar } = useUIStore();
  const { user, organization } = useAuthStore();

  const isActive = (href: string) => pathname === href || pathname.startsWith(`${href}/`);

  return (
    <motion.aside
      initial={false}
      animate={{ width: sidebarOpen ? 240 : 68 }}
      transition={{ duration: 0.3, ease: "easeInOut" }}
      className="flex flex-col h-screen bg-sidebar border-r border-sidebar-border relative z-20 shrink-0"
    >
      {/* Logo */}
      <div className="flex items-center h-16 px-4 border-b border-sidebar-border">
        <Link href="/dashboard" className="flex items-center gap-3 min-w-0">
          <div className="flex items-center justify-center w-9 h-9 rounded-lg bg-gradient-to-br from-gold-500 to-gold-700 shrink-0 shadow-lg">
            <Building2 className="w-5 h-5 text-navy-900" />
          </div>
          <AnimatePresence>
            {sidebarOpen && (
              <motion.div
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -10 }}
                transition={{ duration: 0.2 }}
                className="flex flex-col min-w-0"
              >
                <span className="text-sm font-bold text-sidebar-foreground leading-tight">
                  ArchiTrack
                </span>
                <span className="text-[10px] text-gold-400 font-medium leading-tight">
                  2026
                </span>
              </motion.div>
            )}
          </AnimatePresence>
        </Link>
      </div>

      {/* Navigation */}
      <nav className="flex-1 overflow-y-auto py-4 px-2 scrollbar-hide">
        {/* Organization */}
        <AnimatePresence>
          {sidebarOpen && organization && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="mx-1 mb-3 px-2 py-1.5 rounded-lg bg-sidebar-accent/50"
            >
              <p className="text-[10px] text-sidebar-foreground/40 uppercase tracking-wider font-semibold">
                Organization
              </p>
              <p className="text-xs text-sidebar-foreground/80 font-medium truncate mt-0.5">
                {organization.name}
              </p>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Main nav */}
        <div className="space-y-0.5">
          {navItems.map((item) => {
            const active = isActive(item.href);
            return (
              <Link key={item.href} href={item.href}>
                <motion.div
                  whileHover={{ x: 2 }}
                  className={cn(
                    "sidebar-item",
                    active && "active",
                    item.highlight && !active && "text-gold-400 hover:text-gold-300",
                    !sidebarOpen && "justify-center px-0"
                  )}
                >
                  <item.icon
                    className={cn(
                      "w-5 h-5 shrink-0",
                      item.highlight && "text-gold-400",
                      active && "text-sidebar-primary"
                    )}
                  />
                  <AnimatePresence>
                    {sidebarOpen && (
                      <motion.span
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="truncate flex-1"
                      >
                        {item.label}
                      </motion.span>
                    )}
                  </AnimatePresence>
                  {sidebarOpen && item.highlight && (
                    <Badge className="text-[9px] px-1.5 py-0 bg-gold-500/20 text-gold-400 border-0">
                      AI
                    </Badge>
                  )}
                </motion.div>
              </Link>
            );
          })}
        </div>

        {/* Separator */}
        <div className="my-3 border-t border-sidebar-border" />

        {/* Bottom nav */}
        <div className="space-y-0.5">
          {bottomItems.map((item) => {
            const active = isActive(item.href);
            return (
              <Link key={item.href} href={item.href}>
                <motion.div
                  whileHover={{ x: 2 }}
                  className={cn(
                    "sidebar-item",
                    active && "active",
                    !sidebarOpen && "justify-center px-0"
                  )}
                >
                  <item.icon className={cn("w-5 h-5 shrink-0", active && "text-sidebar-primary")} />
                  <AnimatePresence>
                    {sidebarOpen && (
                      <motion.span initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
                        {item.label}
                      </motion.span>
                    )}
                  </AnimatePresence>
                </motion.div>
              </Link>
            );
          })}
        </div>
      </nav>

      {/* User */}
      <div className="p-3 border-t border-sidebar-border">
        <div className={cn("flex items-center gap-3", !sidebarOpen && "justify-center")}>
          <Avatar className="h-8 w-8 shrink-0 ring-2 ring-sidebar-border">
            <AvatarImage src={user?.avatarUrl ?? ""} />
            <AvatarFallback className="text-xs">
              {user ? getInitials(user.name) : "AT"}
            </AvatarFallback>
          </Avatar>
          <AnimatePresence>
            {sidebarOpen && user && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="flex-1 min-w-0"
              >
                <p className="text-xs font-medium text-sidebar-foreground truncate">
                  {user.name}
                </p>
                <p className="text-[10px] text-sidebar-foreground/50 truncate">
                  {user.email}
                </p>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>

      {/* Toggle */}
      <button
        onClick={toggleSidebar}
        className="absolute -right-3 top-20 z-30 flex items-center justify-center w-6 h-6 rounded-full bg-sidebar border border-sidebar-border text-sidebar-foreground/60 hover:text-sidebar-foreground shadow-md transition-colors"
      >
        {sidebarOpen ? (
          <ChevronLeft className="w-3 h-3" />
        ) : (
          <ChevronRight className="w-3 h-3" />
        )}
      </button>
    </motion.aside>
  );
}
