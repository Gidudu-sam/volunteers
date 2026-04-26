export const packages = [
  {
    id: "pkg-30m",
    name: "Quick 30",
    durationLabel: "30 Minutes",
    price: 500,
    description: "Short access for messaging and quick browsing."
  },
  {
    id: "pkg-1h",
    name: "Express Hour",
    durationLabel: "1 Hour",
    price: 1000,
    description: "Balanced package for work, social, and streaming."
  },
  {
    id: "pkg-3h",
    name: "Flex 3",
    durationLabel: "3 Hours",
    price: 2500,
    description: "Longer browsing and study sessions."
  },
  {
    id: "pkg-day",
    name: "All Day",
    durationLabel: "Full Day",
    price: 5000,
    description: "Full day of hotspot access with stable speeds."
  },
  {
    id: "pkg-week",
    name: "Weekly Pro",
    durationLabel: "Weekly",
    price: 20000,
    description: "Designed for repeat customers and residents."
  }
];

export const metrics = [
  { label: "Revenue Today", value: "UGX 486,000", change: "+18.2%" },
  { label: "Monthly Revenue", value: "UGX 8.9M", change: "+12.4%" },
  { label: "Active Users Online", value: "184", change: "+21 live" },
  { label: "Failed Payments", value: "9", change: "-3 today" }
];

export const transactions = [
  {
    id: "txn-1001",
    reference: "WF-1001",
    phone: "0772001122",
    packageName: "Full Day",
    amount: 5000,
    status: "completed"
  },
  {
    id: "txn-1002",
    reference: "WF-1002",
    phone: "0753114098",
    packageName: "1 Hour",
    amount: 1000,
    status: "pending"
  }
];

export const sessions = [
  {
    id: "ses-2001",
    phone: "0772001122",
    packageName: "Full Day",
    voucherCode: "WF-AUTO-9921",
    macAddress: "98:4F:EE:88:91:02"
  }
];

export const revenueSeries = [
  { label: "Mon", revenue: 640000 },
  { label: "Tue", revenue: 720000 },
  { label: "Wed", revenue: 690000 },
  { label: "Thu", revenue: 880000 },
  { label: "Fri", revenue: 1040000 },
  { label: "Sat", revenue: 1260000 },
  { label: "Sun", revenue: 1180000 }
];

export const portalHighlights = [
  "Captive portal optimized for mobile hotspot users",
  "Mock mobile money checkout for MVP demos",
  "Automatic connection flow simulation after payment verification"
];
