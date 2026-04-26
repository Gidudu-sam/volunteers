import { DashboardMetric, Package, PaymentTransaction, Session } from "@/lib/types";

export const packages: Package[] = [
  {
    id: "pkg-30m",
    name: "Quick 30",
    durationLabel: "30 Minutes",
    durationMinutes: 30,
    price: 500,
    description: "Perfect for chats, check-ins, and a quick browse.",
    speed: "10 Mbps burst",
    dataCapGb: 1
  },
  {
    id: "pkg-1h",
    name: "Express Hour",
    durationLabel: "1 Hour",
    durationMinutes: 60,
    price: 1000,
    description: "Balanced speed for streaming, social, and work.",
    speed: "15 Mbps shared",
    dataCapGb: 2,
    popular: true
  },
  {
    id: "pkg-3h",
    name: "Flex 3",
    durationLabel: "3 Hours",
    durationMinutes: 180,
    price: 2500,
    description: "Ideal for study sessions, meetings, and longer browsing.",
    speed: "20 Mbps shared",
    dataCapGb: 5
  },
  {
    id: "pkg-day",
    name: "All Day",
    durationLabel: "Full Day",
    durationMinutes: 1440,
    price: 5000,
    description: "A full-day pass with steady performance.",
    speed: "25 Mbps shared",
    dataCapGb: 20
  },
  {
    id: "pkg-week",
    name: "Weekly Pro",
    durationLabel: "Weekly",
    durationMinutes: 10080,
    price: 20000,
    description: "Best for residents, repeat guests, and remote work.",
    speed: "30 Mbps shared",
    dataCapGb: null
  }
];

export const recentTransactions: PaymentTransaction[] = [
  {
    id: "txn-1001",
    phone: "0772001122",
    packageId: "pkg-day",
    packageName: "Full Day",
    amount: 5000,
    provider: "mtn",
    status: "completed",
    createdAt: "2026-04-26T10:20:00Z",
    reference: "WF-44K92",
    deviceId: "dev-apple-12",
  },
  {
    id: "txn-1002",
    phone: "0753114098",
    packageId: "pkg-1h",
    packageName: "1 Hour",
    amount: 1000,
    provider: "airtel",
    status: "verifying",
    createdAt: "2026-04-26T10:26:00Z",
    reference: "WF-44L10",
    deviceId: "dev-samsung-a6",
  },
  {
    id: "txn-1003",
    phone: "0709557832",
    packageId: "pkg-week",
    packageName: "Weekly",
    amount: 20000,
    provider: "mtn",
    status: "failed",
    createdAt: "2026-04-26T08:05:00Z",
    reference: "WF-44D31",
    deviceId: "dev-infinix-note"
  }
];

export const activeSessions: Session[] = [
  {
    id: "ses-2001",
    phone: "0772001122",
    packageName: "Full Day",
    expiresAt: "2026-04-26T22:20:00Z",
    macAddress: "98:4F:EE:88:91:02",
    voucherCode: "AP-8X2H-44LQ",
    status: "active"
  },
  {
    id: "ses-2002",
    phone: "0784112111",
    packageName: "3 Hours",
    expiresAt: "2026-04-26T14:45:00Z",
    macAddress: "40:91:51:3C:C2:99",
    voucherCode: "AP-4L1M-90PW",
    status: "active"
  }
];

export const dashboardMetrics: DashboardMetric[] = [
  { label: "Revenue Today", value: "UGX 486,000", change: "+18.2%" },
  { label: "Monthly Revenue", value: "UGX 8.9M", change: "+12.4%" },
  { label: "Active Users Online", value: "184", change: "+21 live" },
  { label: "Failed Payments", value: "9", change: "-3 from yesterday" }
];

export const revenueSeries = [
  { day: "Mon", revenue: 640000, sales: 112 },
  { day: "Tue", revenue: 720000, sales: 123 },
  { day: "Wed", revenue: 690000, sales: 117 },
  { day: "Thu", revenue: 880000, sales: 148 },
  { day: "Fri", revenue: 1040000, sales: 181 },
  { day: "Sat", revenue: 1260000, sales: 204 },
  { day: "Sun", revenue: 1180000, sales: 193 }
];
