import { type ClassValue, clsx } from "clsx";
import { twMerge } from "tailwind-merge";
import { format, formatDistanceToNow, isValid } from "date-fns";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatCurrency(
  amount: number,
  currency: string = "KES",
  locale: string = "en-KE"
): string {
  return new Intl.NumberFormat(locale, {
    style: "currency",
    currency,
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(amount);
}

export function formatDate(date: string | Date | null | undefined): string {
  if (!date) return "—";
  const d = new Date(date);
  if (!isValid(d)) return "—";
  return format(d, "MMM d, yyyy");
}

export function formatDateTime(date: string | Date | null | undefined): string {
  if (!date) return "—";
  const d = new Date(date);
  if (!isValid(d)) return "—";
  return format(d, "MMM d, yyyy h:mm a");
}

export function formatRelativeTime(date: string | Date | null | undefined): string {
  if (!date) return "—";
  const d = new Date(date);
  if (!isValid(d)) return "—";
  return formatDistanceToNow(d, { addSuffix: true });
}

export function formatNumber(num: number): string {
  if (num >= 1_000_000) return `${(num / 1_000_000).toFixed(1)}M`;
  if (num >= 1_000) return `${(num / 1_000).toFixed(1)}K`;
  return num.toString();
}

export function getInitials(name: string): string {
  return name
    .split(" ")
    .map((n) => n[0])
    .join("")
    .toUpperCase()
    .slice(0, 2);
}

export function slugify(text: string): string {
  return text
    .toLowerCase()
    .replace(/[^\w\s-]/g, "")
    .replace(/[\s_-]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

export function generateProjectCode(name: string): string {
  const prefix = name
    .split(" ")
    .map((w) => w[0])
    .join("")
    .toUpperCase()
    .slice(0, 3);
  const year = new Date().getFullYear().toString().slice(-2);
  const num = Math.floor(Math.random() * 900) + 100;
  return `${prefix}-${year}-${num}`;
}

export function calculateProgress(
  completed: number,
  total: number
): number {
  if (total === 0) return 0;
  return Math.round((completed / total) * 100);
}

export function getBudgetRisk(spent: number, budget: number): "low" | "medium" | "high" | "critical" {
  const pct = (spent / budget) * 100;
  if (pct < 70) return "low";
  if (pct < 85) return "medium";
  if (pct < 100) return "high";
  return "critical";
}

export function getStageColor(stage: string): string {
  const colors: Record<string, string> = {
    CONCEPT: "bg-purple-100 text-purple-700 border-purple-200",
    DESIGN: "bg-blue-100 text-blue-700 border-blue-200",
    DOCUMENTATION: "bg-indigo-100 text-indigo-700 border-indigo-200",
    APPROVAL: "bg-amber-100 text-amber-700 border-amber-200",
    PROCUREMENT: "bg-orange-100 text-orange-700 border-orange-200",
    CONSTRUCTION: "bg-red-100 text-red-700 border-red-200",
    HANDOVER: "bg-teal-100 text-teal-700 border-teal-200",
    MAINTENANCE: "bg-green-100 text-green-700 border-green-200",
    COMPLETED: "bg-emerald-100 text-emerald-700 border-emerald-200",
  };
  return colors[stage] ?? "bg-gray-100 text-gray-700 border-gray-200";
}

export function getStatusColor(status: string): string {
  const colors: Record<string, string> = {
    ACTIVE: "bg-emerald-100 text-emerald-700",
    ON_HOLD: "bg-amber-100 text-amber-700",
    DELAYED: "bg-red-100 text-red-700",
    COMPLETED: "bg-blue-100 text-blue-700",
    CANCELLED: "bg-gray-100 text-gray-700",
    ARCHIVED: "bg-gray-100 text-gray-500",
  };
  return colors[status] ?? "bg-gray-100 text-gray-700";
}

export function getPriorityColor(priority: string): string {
  const colors: Record<string, string> = {
    LOW: "priority-low",
    MEDIUM: "priority-medium",
    HIGH: "priority-high",
    CRITICAL: "priority-critical",
  };
  return colors[priority] ?? "priority-low";
}

export function truncate(str: string, length: number): string {
  if (str.length <= length) return str;
  return str.slice(0, length) + "...";
}
