// ─── User & Auth ──────────────────────────────────────────────────────────────

export type UserRole =
  | "SUPER_ADMIN"
  | "ORG_ADMIN"
  | "PROJECT_MANAGER"
  | "ARCHITECT"
  | "ENGINEER"
  | "QUANTITY_SURVEYOR"
  | "CONTRACTOR"
  | "SITE_SUPERVISOR"
  | "CLIENT";

export interface User {
  id: string;
  email: string;
  name: string;
  avatarUrl: string | null;
  phone: string | null;
  jobTitle: string | null;
  bio: string | null;
  isActive: boolean;
  emailVerified: boolean;
  mfaEnabled: boolean;
  lastLoginAt: string | null;
  createdAt: string;
}

export interface OrganizationMember {
  id: string;
  organizationId: string;
  userId: string;
  role: UserRole;
  isOwner: boolean;
  joinedAt: string;
  user?: User;
}

// ─── Organization ─────────────────────────────────────────────────────────────

export interface Organization {
  id: string;
  name: string;
  slug: string;
  logoUrl: string | null;
  website: string | null;
  email: string | null;
  phone: string | null;
  address: string | null;
  city: string | null;
  country: string;
  currency: string;
  timezone: string;
  isActive: boolean;
  plan: string;
  createdAt: string;
}

// ─── Projects ─────────────────────────────────────────────────────────────────

export type ProjectStatus =
  | "ACTIVE"
  | "ON_HOLD"
  | "DELAYED"
  | "COMPLETED"
  | "CANCELLED"
  | "ARCHIVED";

export type ProjectStage =
  | "CONCEPT"
  | "DESIGN"
  | "DOCUMENTATION"
  | "APPROVAL"
  | "PROCUREMENT"
  | "CONSTRUCTION"
  | "HANDOVER"
  | "MAINTENANCE"
  | "COMPLETED";

export interface Project {
  id: string;
  organizationId: string;
  clientId: string | null;
  createdById: string;
  name: string;
  code: string;
  description: string | null;
  status: ProjectStatus;
  stage: ProjectStage;
  coverImageUrl: string | null;
  address: string | null;
  city: string | null;
  country: string;
  latitude: number | null;
  longitude: number | null;
  startDate: string | null;
  endDate: string | null;
  budget: number;
  currency: string;
  contractValue: number | null;
  progress: number;
  riskLevel: string;
  createdAt: string;
  updatedAt: string;
  client?: Client;
  _count?: {
    tasks: number;
    drawings: number;
    siteReports: number;
  };
}

export interface Milestone {
  id: string;
  projectId: string;
  name: string;
  description: string | null;
  dueDate: string;
  completedAt: string | null;
  isCompleted: boolean;
  createdAt: string;
}

// ─── Tasks ────────────────────────────────────────────────────────────────────

export type TaskPriority = "LOW" | "MEDIUM" | "HIGH" | "CRITICAL";
export type TaskStatus =
  | "BACKLOG"
  | "TODO"
  | "IN_PROGRESS"
  | "IN_REVIEW"
  | "DONE"
  | "CANCELLED";

export interface Task {
  id: string;
  projectId: string;
  assigneeId: string | null;
  createdById: string;
  parentTaskId: string | null;
  title: string;
  description: string | null;
  status: TaskStatus;
  priority: TaskPriority;
  tags: string[];
  startDate: string | null;
  dueDate: string | null;
  completedAt: string | null;
  estimatedHours: number | null;
  actualHours: number | null;
  position: number;
  isRecurring: boolean;
  createdAt: string;
  updatedAt: string;
  assignee?: User;
  project?: Project;
  subTasks?: Task[];
  _count?: { subTasks: number; comments: number };
}

// ─── Drawings ─────────────────────────────────────────────────────────────────

export type DrawingStatus = "DRAFT" | "IN_REVIEW" | "APPROVED" | "SUPERSEDED" | "REJECTED";

export interface Drawing {
  id: string;
  projectId: string;
  uploadedById: string;
  title: string;
  drawingNumber: string | null;
  discipline: string | null;
  status: DrawingStatus;
  currentVersion: number;
  fileUrl: string;
  fileSize: number | null;
  fileType: string | null;
  thumbnailUrl: string | null;
  description: string | null;
  tags: string[];
  approvedById: string | null;
  approvedAt: string | null;
  createdAt: string;
  updatedAt: string;
  uploadedBy?: User;
}

// ─── Finance ──────────────────────────────────────────────────────────────────

export type InvoiceStatus = "DRAFT" | "SENT" | "PAID" | "OVERDUE" | "CANCELLED";
export type PurchaseOrderStatus = "PENDING" | "APPROVED" | "DELIVERED" | "CANCELLED";
export type ChangeOrderStatus = "PENDING" | "APPROVED" | "REJECTED";

export interface BudgetItem {
  id: string;
  projectId: string;
  category: string;
  description: string;
  budgeted: number;
  spent: number;
  createdAt: string;
}

export interface Expense {
  id: string;
  projectId: string;
  category: string;
  description: string;
  amount: number;
  vendor: string | null;
  receiptUrl: string | null;
  expenseDate: string;
  approvedBy: string | null;
  createdAt: string;
}

export interface Invoice {
  id: string;
  projectId: string;
  invoiceNo: string;
  clientId: string | null;
  status: InvoiceStatus;
  amount: number;
  tax: number;
  totalAmount: number;
  dueDate: string | null;
  paidAt: string | null;
  notes: string | null;
  createdAt: string;
  client?: Client;
}

export interface PurchaseOrder {
  id: string;
  projectId: string;
  poNumber: string;
  vendor: string;
  status: PurchaseOrderStatus;
  totalAmount: number;
  orderDate: string;
  deliveryDate: string | null;
  notes: string | null;
  createdAt: string;
}

export interface ChangeOrder {
  id: string;
  projectId: string;
  coNumber: string;
  title: string;
  description: string | null;
  status: ChangeOrderStatus;
  amount: number;
  reason: string | null;
  approvedBy: string | null;
  approvedAt: string | null;
  createdAt: string;
}

// ─── Site ─────────────────────────────────────────────────────────────────────

export type SiteReportType = "DAILY" | "WEEKLY" | "INCIDENT" | "INSPECTION";

export interface SiteReport {
  id: string;
  projectId: string;
  reportedById: string;
  type: SiteReportType;
  title: string;
  content: string;
  weather: string | null;
  temperature: string | null;
  workforce: number | null;
  latitude: number | null;
  longitude: number | null;
  reportDate: string;
  createdAt: string;
  reportedBy?: User;
  photos?: SitePhoto[];
}

export interface SitePhoto {
  id: string;
  siteReportId: string;
  url: string;
  caption: string | null;
  fileType: string | null;
  latitude: number | null;
  longitude: number | null;
  createdAt: string;
}

// ─── Clients ──────────────────────────────────────────────────────────────────

export interface Client {
  id: string;
  organizationId: string;
  name: string;
  email: string | null;
  phone: string | null;
  company: string | null;
  address: string | null;
  avatarUrl: string | null;
  portalAccess: boolean;
  portalToken: string | null;
  notes: string | null;
  createdAt: string;
}

// ─── Inventory ────────────────────────────────────────────────────────────────

export type InventoryCategory = "MATERIAL" | "EQUIPMENT" | "VEHICLE" | "TOOL";
export type InventoryStatus = "AVAILABLE" | "IN_USE" | "MAINTENANCE" | "RETIRED";

export interface InventoryItem {
  id: string;
  organizationId: string;
  name: string;
  category: InventoryCategory;
  status: InventoryStatus;
  qrCode: string | null;
  quantity: number;
  unit: string | null;
  location: string | null;
  condition: string | null;
  purchaseDate: string | null;
  purchasePrice: number | null;
  notes: string | null;
  imageUrl: string | null;
  nextMaintenance: string | null;
  createdAt: string;
}

// ─── Communications ───────────────────────────────────────────────────────────

export interface ChatRoom {
  id: string;
  projectId: string | null;
  name: string;
  isGeneral: boolean;
  createdAt: string;
}

export interface ChatMessage {
  id: string;
  roomId: string;
  senderId: string;
  content: string;
  fileUrl: string | null;
  fileName: string | null;
  fileType: string | null;
  isEdited: boolean;
  createdAt: string;
  sender?: User;
}

// ─── Notifications ────────────────────────────────────────────────────────────

export type NotificationType =
  | "TASK_ASSIGNED"
  | "TASK_DUE"
  | "DRAWING_APPROVED"
  | "DRAWING_REJECTED"
  | "INVOICE_DUE"
  | "PROJECT_UPDATE"
  | "MENTION"
  | "SYSTEM";

export interface Notification {
  id: string;
  organizationId: string;
  userId: string;
  type: NotificationType;
  title: string;
  body: string | null;
  link: string | null;
  isRead: boolean;
  createdAt: string;
}

// ─── AI ───────────────────────────────────────────────────────────────────────

export interface AIMessage {
  role: "user" | "assistant" | "system";
  content: string;
  createdAt?: string;
}

export interface AIConversation {
  id: string;
  userId: string;
  title: string | null;
  messages: AIMessage[];
  createdAt: string;
  updatedAt: string;
}

// ─── Dashboard ────────────────────────────────────────────────────────────────

export interface DashboardStats {
  totalProjects: number;
  activeProjects: number;
  delayedProjects: number;
  completedProjects: number;
  totalBudget: number;
  totalSpent: number;
  totalTasks: number;
  completedTasks: number;
  overdueInvoices: number;
  teamMembers: number;
}

export interface ActivityItem {
  id: string;
  type: string;
  description: string;
  user: string;
  avatarUrl: string | null;
  timestamp: string;
  projectName?: string;
}
