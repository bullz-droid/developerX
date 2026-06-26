import type { Metadata } from "next";
import { DashboardClient } from "@/components/dashboard/dashboard-client";

export const metadata: Metadata = {
  title: "Executive Dashboard",
  description: "Real-time overview of all projects, finance, team performance and risk metrics",
};

export default function DashboardPage() {
  return <DashboardClient />;
}
