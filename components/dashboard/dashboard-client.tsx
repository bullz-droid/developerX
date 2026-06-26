"use client";

import { motion } from "framer-motion";
import {
  FolderOpen,
  AlertTriangle,
  CheckCircle2,
  Clock,
  DollarSign,
  TrendingUp,
  TrendingDown,
  Users,
  Activity,
  Zap,
  ArrowUpRight,
  ArrowDownRight,
  BarChart3,
} from "lucide-react";
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  BarChart,
  Bar,
  Legend,
} from "recharts";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { formatCurrency, formatRelativeTime, getInitials } from "@/lib/utils";
import Link from "next/link";

// ─── Mock Data ────────────────────────────────────────────────────────────────

const revenueData = [
  { month: "Jan", revenue: 4200000, expenses: 2800000 },
  { month: "Feb", revenue: 5100000, expenses: 3200000 },
  { month: "Mar", revenue: 4800000, expenses: 2900000 },
  { month: "Apr", revenue: 6200000, expenses: 3800000 },
  { month: "May", revenue: 5900000, expenses: 3500000 },
  { month: "Jun", revenue: 7100000, expenses: 4100000 },
];

const projectStatusData = [
  { name: "Active", value: 12, color: "#10b981" },
  { name: "Delayed", value: 3, color: "#ef4444" },
  { name: "On Hold", value: 2, color: "#f59e0b" },
  { name: "Completed", value: 8, color: "#3b82f6" },
];

const teamProductivityData = [
  { name: "Architects", tasks: 48, completed: 42 },
  { name: "Engineers", tasks: 36, completed: 28 },
  { name: "QS", tasks: 24, completed: 22 },
  { name: "Contractors", tasks: 60, completed: 45 },
  { name: "Site Sup", tasks: 30, completed: 27 },
];

const recentActivity = [
  {
    id: "1",
    user: "Amara Osei",
    avatar: null,
    action: "uploaded drawing",
    target: "Ground Floor Plan Rev.3",
    project: "Westlands Office Tower",
    time: new Date(Date.now() - 5 * 60 * 1000).toISOString(),
    type: "drawing",
  },
  {
    id: "2",
    user: "David Kimani",
    avatar: null,
    action: "completed task",
    target: "Structural Analysis Report",
    project: "Karen Residential Complex",
    time: new Date(Date.now() - 18 * 60 * 1000).toISOString(),
    type: "task",
  },
  {
    id: "3",
    user: "Grace Muthoni",
    avatar: null,
    action: "submitted site report",
    target: "Daily Report – Block C",
    project: "Kilimani Mixed-Use Development",
    time: new Date(Date.now() - 45 * 60 * 1000).toISOString(),
    type: "site",
  },
  {
    id: "4",
    user: "James Otieno",
    avatar: null,
    action: "approved invoice",
    target: "INV-2026-047 – KES 2.4M",
    project: "Gigiri Embassy Quarter",
    time: new Date(Date.now() - 2 * 3600 * 1000).toISOString(),
    type: "finance",
  },
  {
    id: "5",
    user: "Sarah Wanjiku",
    avatar: null,
    action: "added milestone",
    target: "Foundation Completion",
    project: "Runda Luxury Villas",
    time: new Date(Date.now() - 3 * 3600 * 1000).toISOString(),
    type: "project",
  },
];

const upcomingDeadlines = [
  { id: "1", name: "HVAC Shop Drawings Review", project: "Westlands Tower", dueDate: "2026-06-28", priority: "HIGH" },
  { id: "2", name: "Structural Permit Submission", project: "Kilimani Mixed-Use", dueDate: "2026-06-30", priority: "CRITICAL" },
  { id: "3", name: "Client Presentation – Design DD", project: "Karen Residential", dueDate: "2026-07-02", priority: "HIGH" },
  { id: "4", name: "BOQ Finalization", project: "Runda Luxury Villas", dueDate: "2026-07-05", priority: "MEDIUM" },
];

const activeProjects = [
  { id: "1", name: "Westlands Office Tower", stage: "CONSTRUCTION", progress: 68, budget: 485000000, spent: 312000000, risk: "MEDIUM" },
  { id: "2", name: "Karen Residential Complex", stage: "DESIGN", progress: 35, budget: 280000000, spent: 85000000, risk: "LOW" },
  { id: "3", name: "Kilimani Mixed-Use", stage: "DOCUMENTATION", progress: 52, budget: 620000000, spent: 198000000, risk: "HIGH" },
  { id: "4", name: "Gigiri Embassy Quarter", stage: "PROCUREMENT", progress: 44, budget: 350000000, spent: 142000000, risk: "LOW" },
];

// ─── Components ───────────────────────────────────────────────────────────────

const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.07 },
  },
};

const item = {
  hidden: { opacity: 0, y: 16 },
  show: { opacity: 1, y: 0, transition: { type: "spring", stiffness: 300, damping: 30 } },
};

function StatCard({
  title,
  value,
  subtitle,
  icon: Icon,
  trend,
  trendValue,
  gradient,
}: {
  title: string;
  value: string | number;
  subtitle?: string;
  icon: React.ComponentType<{ className?: string }>;
  trend?: "up" | "down" | "neutral";
  trendValue?: string;
  gradient?: string;
}) {
  return (
    <motion.div variants={item}>
      <Card className="stat-card overflow-hidden relative group">
        <div
          className={`absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 ${
            gradient ?? "bg-gradient-to-br from-primary/5 to-transparent"
          }`}
        />
        <CardContent className="p-6 relative">
          <div className="flex items-start justify-between mb-4">
            <div
              className={`p-2.5 rounded-xl ${
                gradient
                  ? "bg-gradient-to-br from-gold-500/20 to-gold-700/10 text-gold-500"
                  : "bg-primary/10 text-primary"
              }`}
            >
              <Icon className="w-5 h-5" />
            </div>
            {trend && trendValue && (
              <div
                className={`flex items-center gap-1 text-xs font-medium px-2 py-1 rounded-full ${
                  trend === "up"
                    ? "bg-emerald-100 text-emerald-600 dark:bg-emerald-900/30 dark:text-emerald-400"
                    : "bg-red-100 text-red-600 dark:bg-red-900/30 dark:text-red-400"
                }`}
              >
                {trend === "up" ? (
                  <ArrowUpRight className="w-3 h-3" />
                ) : (
                  <ArrowDownRight className="w-3 h-3" />
                )}
                {trendValue}
              </div>
            )}
          </div>
          <p className="text-2xl font-bold text-foreground mb-1">{value}</p>
          <p className="text-sm font-medium text-foreground/70">{title}</p>
          {subtitle && (
            <p className="text-xs text-muted-foreground mt-1">{subtitle}</p>
          )}
        </CardContent>
      </Card>
    </motion.div>
  );
}

function RiskBadge({ risk }: { risk: string }) {
  const map: Record<string, string> = {
    LOW: "success",
    MEDIUM: "warning",
    HIGH: "danger",
    CRITICAL: "destructive",
  };
  return (
    <Badge variant={(map[risk] as "success" | "warning" | "danger") ?? "default"}>
      {risk}
    </Badge>
  );
}

function StageBadge({ stage }: { stage: string }) {
  const label: Record<string, string> = {
    CONCEPT: "Concept",
    DESIGN: "Design",
    DOCUMENTATION: "Docs",
    APPROVAL: "Approval",
    PROCUREMENT: "Procurement",
    CONSTRUCTION: "Construction",
    HANDOVER: "Handover",
    MAINTENANCE: "Maintenance",
    COMPLETED: "Completed",
  };
  return (
    <Badge variant="outline" className="text-xs">
      {label[stage] ?? stage}
    </Badge>
  );
}

// ─── Main Dashboard ────────────────────────────────────────────────────────────

export function DashboardClient() {
  return (
    <div className="p-6 space-y-6 max-w-[1600px] mx-auto">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-foreground">
            Executive Dashboard
          </h1>
          <p className="text-muted-foreground text-sm mt-1">
            Thursday, 26 June 2026 · Nairobi, Kenya
          </p>
        </div>
        <div className="flex items-center gap-2">
          <Button variant="outline" size="sm">
            <BarChart3 className="w-4 h-4 mr-2" />
            Export Report
          </Button>
          <Button size="sm" variant="gold" asChild>
            <Link href="/projects/new">+ New Project</Link>
          </Button>
        </div>
      </div>

      {/* KPI Cards */}
      <motion.div
        variants={container}
        initial="hidden"
        animate="show"
        className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-4 gap-4"
      >
        <StatCard
          title="Active Projects"
          value={12}
          subtitle="3 nearing deadline"
          icon={FolderOpen}
          trend="up"
          trendValue="+2 this month"
        />
        <StatCard
          title="Total Budget (Active)"
          value="KES 1.74B"
          subtitle="68% utilized across projects"
          icon={DollarSign}
          trend="neutral"
          gradient="bg-gradient-to-br from-gold-500/5 to-transparent"
        />
        <StatCard
          title="Tasks Completed"
          value="247 / 312"
          subtitle="79% completion rate"
          icon={CheckCircle2}
          trend="up"
          trendValue="+12% vs last week"
        />
        <StatCard
          title="Team Members"
          value={38}
          subtitle="Across 5 disciplines"
          icon={Users}
          trend="up"
          trendValue="+3 this month"
        />
      </motion.div>

      {/* Revenue Chart + Project Status */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Revenue Chart */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="lg:col-span-2"
        >
          <Card>
            <CardHeader className="pb-2">
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle>Revenue vs Expenses</CardTitle>
                  <CardDescription>6-month financial overview (KES)</CardDescription>
                </div>
                <div className="flex items-center gap-3 text-xs text-muted-foreground">
                  <span className="flex items-center gap-1.5">
                    <span className="w-3 h-1.5 rounded-full bg-primary block" />
                    Revenue
                  </span>
                  <span className="flex items-center gap-1.5">
                    <span className="w-3 h-1.5 rounded-full bg-red-400 block" />
                    Expenses
                  </span>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={240}>
                <AreaChart data={revenueData} margin={{ top: 5, right: 10, left: 0, bottom: 0 }}>
                  <defs>
                    <linearGradient id="colorRevenue" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="hsl(var(--primary))" stopOpacity={0.3} />
                      <stop offset="95%" stopColor="hsl(var(--primary))" stopOpacity={0} />
                    </linearGradient>
                    <linearGradient id="colorExpenses" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#ef4444" stopOpacity={0.2} />
                      <stop offset="95%" stopColor="#ef4444" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                  <XAxis dataKey="month" tick={{ fontSize: 12, fill: "hsl(var(--muted-foreground))" }} axisLine={false} tickLine={false} />
                  <YAxis tick={{ fontSize: 11, fill: "hsl(var(--muted-foreground))" }} axisLine={false} tickLine={false}
                    tickFormatter={(v) => `${(v / 1000000).toFixed(1)}M`} />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: "hsl(var(--card))",
                      border: "1px solid hsl(var(--border))",
                      borderRadius: "0.75rem",
                      fontSize: "12px",
                    }}
                    formatter={(v: number) => [`KES ${(v / 1000000).toFixed(2)}M`, ""]}
                  />
                  <Area type="monotone" dataKey="revenue" stroke="hsl(var(--primary))" strokeWidth={2} fill="url(#colorRevenue)" />
                  <Area type="monotone" dataKey="expenses" stroke="#ef4444" strokeWidth={2} fill="url(#colorExpenses)" />
                </AreaChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </motion.div>

        {/* Project Status Donut */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
        >
          <Card className="h-full">
            <CardHeader className="pb-2">
              <CardTitle>Project Status</CardTitle>
              <CardDescription>25 total projects</CardDescription>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={160}>
                <PieChart>
                  <Pie
                    data={projectStatusData}
                    cx="50%"
                    cy="50%"
                    innerRadius={45}
                    outerRadius={70}
                    paddingAngle={4}
                    dataKey="value"
                  >
                    {projectStatusData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} strokeWidth={0} />
                    ))}
                  </Pie>
                  <Tooltip
                    contentStyle={{
                      backgroundColor: "hsl(var(--card))",
                      border: "1px solid hsl(var(--border))",
                      borderRadius: "0.75rem",
                      fontSize: "12px",
                    }}
                  />
                </PieChart>
              </ResponsiveContainer>
              <div className="grid grid-cols-2 gap-2 mt-2">
                {projectStatusData.map((s) => (
                  <div key={s.name} className="flex items-center gap-2 text-xs">
                    <span className="w-2.5 h-2.5 rounded-full shrink-0" style={{ backgroundColor: s.color }} />
                    <span className="text-muted-foreground">{s.name}</span>
                    <span className="ml-auto font-semibold text-foreground">{s.value}</span>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </div>

      {/* Active Projects + Activity */}
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
        {/* Active Projects */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="xl:col-span-2"
        >
          <Card>
            <CardHeader className="pb-3">
              <div className="flex items-center justify-between">
                <CardTitle>Active Projects</CardTitle>
                <Button variant="ghost" size="sm" asChild>
                  <Link href="/projects">View All →</Link>
                </Button>
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              {activeProjects.map((project) => (
                <Link key={project.id} href={`/projects/${project.id}`}>
                  <div className="p-4 rounded-xl border border-border hover:border-primary/30 hover:bg-muted/30 transition-all duration-200 cursor-pointer group">
                    <div className="flex items-start justify-between mb-3">
                      <div className="flex-1 min-w-0">
                        <p className="font-semibold text-sm text-foreground group-hover:text-primary transition-colors truncate">
                          {project.name}
                        </p>
                        <div className="flex items-center gap-2 mt-1.5">
                          <StageBadge stage={project.stage} />
                          <RiskBadge risk={project.risk} />
                        </div>
                      </div>
                      <span className="text-sm font-bold text-foreground ml-4">{project.progress}%</span>
                    </div>
                    <Progress
                      value={project.progress}
                      className="h-1.5 mb-2"
                      indicatorClassName={
                        project.risk === "HIGH" ? "bg-amber-500" :
                        project.risk === "LOW" ? "bg-emerald-500" :
                        "bg-primary"
                      }
                    />
                    <div className="flex items-center justify-between text-xs text-muted-foreground">
                      <span>Budget: {formatCurrency(project.budget, "KES")}</span>
                      <span>Spent: {formatCurrency(project.spent, "KES")}</span>
                    </div>
                  </div>
                </Link>
              ))}
            </CardContent>
          </Card>
        </motion.div>

        {/* Live Activity Feed */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
        >
          <Card className="h-full">
            <CardHeader className="pb-3">
              <div className="flex items-center gap-2">
                <CardTitle>Live Activity</CardTitle>
                <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              {recentActivity.map((act) => (
                <div key={act.id} className="flex items-start gap-3">
                  <Avatar className="h-8 w-8 shrink-0">
                    <AvatarImage src={act.avatar ?? ""} />
                    <AvatarFallback className="text-xs">
                      {getInitials(act.user)}
                    </AvatarFallback>
                  </Avatar>
                  <div className="flex-1 min-w-0">
                    <p className="text-xs text-foreground leading-snug">
                      <span className="font-semibold">{act.user}</span>{" "}
                      <span className="text-muted-foreground">{act.action}</span>{" "}
                      <span className="font-medium text-primary">{act.target}</span>
                    </p>
                    <p className="text-[10px] text-muted-foreground mt-0.5 truncate">
                      {act.project} · {formatRelativeTime(act.time)}
                    </p>
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>
        </motion.div>
      </div>

      {/* Team Productivity + Deadlines */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Team Productivity */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
        >
          <Card>
            <CardHeader className="pb-2">
              <CardTitle>Team Productivity</CardTitle>
              <CardDescription>Tasks assigned vs completed by discipline</CardDescription>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={200}>
                <BarChart data={teamProductivityData} barGap={4}>
                  <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                  <XAxis dataKey="name" tick={{ fontSize: 11, fill: "hsl(var(--muted-foreground))" }} axisLine={false} tickLine={false} />
                  <YAxis tick={{ fontSize: 11, fill: "hsl(var(--muted-foreground))" }} axisLine={false} tickLine={false} />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: "hsl(var(--card))",
                      border: "1px solid hsl(var(--border))",
                      borderRadius: "0.75rem",
                      fontSize: "12px",
                    }}
                  />
                  <Bar dataKey="tasks" name="Assigned" fill="hsl(var(--muted))" radius={[4, 4, 0, 0]} />
                  <Bar dataKey="completed" name="Completed" fill="hsl(var(--primary))" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </motion.div>

        {/* Upcoming Deadlines */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7 }}
        >
          <Card>
            <CardHeader className="pb-3">
              <div className="flex items-center justify-between">
                <CardTitle>Upcoming Deadlines</CardTitle>
                <Clock className="w-4 h-4 text-muted-foreground" />
              </div>
            </CardHeader>
            <CardContent className="space-y-3">
              {upcomingDeadlines.map((d) => (
                <div key={d.id} className="flex items-center gap-3 p-3 rounded-xl border border-border hover:bg-muted/30 transition-colors">
                  <div className={`w-1 h-10 rounded-full ${
                    d.priority === "CRITICAL" ? "bg-red-500" :
                    d.priority === "HIGH" ? "bg-orange-500" :
                    "bg-amber-400"
                  }`} />
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-foreground truncate">{d.name}</p>
                    <p className="text-xs text-muted-foreground truncate">{d.project}</p>
                  </div>
                  <div className="text-right shrink-0">
                    <p className="text-xs font-semibold text-foreground">{d.dueDate}</p>
                    <Badge
                      variant={d.priority === "CRITICAL" ? "danger" : d.priority === "HIGH" ? "warning" : "gold"}
                      className="text-[9px] mt-0.5"
                    >
                      {d.priority}
                    </Badge>
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </div>
  );
}
