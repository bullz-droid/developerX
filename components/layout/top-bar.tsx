"use client";

import { Search, Bell, Moon, Sun, Sparkles, Menu } from "lucide-react";
import { useTheme } from "next-themes";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { useUIStore } from "@/store/ui";
import { useAuthStore } from "@/store/auth";
import { getInitials } from "@/lib/utils";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { createClient } from "@/lib/supabase/client";
import { useRouter } from "next/navigation";

export function TopBar({ title }: { title?: string }) {
  const { theme, setTheme } = useTheme();
  const { setCommandOpen, setAiOpen, toggleSidebar } = useUIStore();
  const { user, clearAuth } = useAuthStore();
  const router = useRouter();

  const handleSignOut = async () => {
    const supabase = createClient();
    await supabase.auth.signOut();
    clearAuth();
    router.push("/login");
  };

  return (
    <header className="h-16 border-b border-border bg-background/95 backdrop-blur-sm flex items-center px-4 gap-4 sticky top-0 z-10">
      {/* Mobile menu */}
      <Button
        size="icon-sm"
        variant="ghost"
        className="lg:hidden"
        onClick={toggleSidebar}
      >
        <Menu className="w-5 h-5" />
      </Button>

      {/* Page title */}
      {title && (
        <h1 className="text-base font-semibold text-foreground hidden sm:block">
          {title}
        </h1>
      )}

      {/* Search */}
      <button
        onClick={() => setCommandOpen(true)}
        className="flex-1 max-w-sm flex items-center gap-2 h-9 px-3 rounded-lg border border-border bg-muted/50 text-muted-foreground text-sm hover:border-primary/30 hover:bg-muted transition-all duration-200"
      >
        <Search className="w-4 h-4 shrink-0" />
        <span className="hidden sm:inline">Search anything...</span>
        <span className="ml-auto hidden sm:flex items-center gap-1">
          <kbd className="text-[10px] bg-background border border-border rounded px-1.5 py-0.5">
            ⌘
          </kbd>
          <kbd className="text-[10px] bg-background border border-border rounded px-1.5 py-0.5">
            K
          </kbd>
        </span>
      </button>

      <div className="flex items-center gap-2 ml-auto">
        {/* AI Assistant */}
        <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
          <Button
            size="icon-sm"
            variant="ghost"
            onClick={() => setAiOpen(true)}
            className="text-gold-500 hover:text-gold-400 hover:bg-gold-500/10"
            title="AI Copilot"
          >
            <Sparkles className="w-5 h-5" />
          </Button>
        </motion.div>

        {/* Notifications */}
        <div className="relative">
          <Button size="icon-sm" variant="ghost" title="Notifications">
            <Bell className="w-5 h-5" />
          </Button>
          <span className="absolute -top-0.5 -right-0.5 w-4 h-4 bg-red-500 rounded-full text-[9px] text-white flex items-center justify-center font-bold">
            3
          </span>
        </div>

        {/* Theme toggle */}
        <Button
          size="icon-sm"
          variant="ghost"
          onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
          title="Toggle theme"
        >
          {theme === "dark" ? (
            <Sun className="w-4 h-4" />
          ) : (
            <Moon className="w-4 h-4" />
          )}
        </Button>

        {/* User menu */}
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <button className="flex items-center gap-2 rounded-lg hover:bg-muted px-2 py-1 transition-colors">
              <Avatar className="h-7 w-7">
                <AvatarImage src={user?.avatarUrl ?? ""} />
                <AvatarFallback className="text-xs">
                  {user ? getInitials(user.name) : "AT"}
                </AvatarFallback>
              </Avatar>
              <span className="text-sm font-medium hidden md:block">
                {user?.name?.split(" ")[0] ?? "User"}
              </span>
            </button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="w-56">
            <DropdownMenuLabel>
              <div>
                <p className="font-medium">{user?.name}</p>
                <p className="text-xs text-muted-foreground">{user?.email}</p>
              </div>
            </DropdownMenuLabel>
            <DropdownMenuSeparator />
            <DropdownMenuItem onClick={() => router.push("/settings")}>
              Profile Settings
            </DropdownMenuItem>
            <DropdownMenuItem onClick={() => router.push("/settings?tab=organization")}>
              Organization
            </DropdownMenuItem>
            <DropdownMenuSeparator />
            <DropdownMenuItem
              onClick={handleSignOut}
              className="text-destructive focus:text-destructive"
            >
              Sign Out
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </header>
  );
}
