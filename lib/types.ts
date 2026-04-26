export type Role = "owner" | "staff";

export type Package = {
  id: string;
  name: string;
  durationLabel: string;
  durationMinutes: number;
  price: number;
  description: string;
  speed: string;
  dataCapGb: number | null;
  popular?: boolean;
};

export type PaymentProvider = "mtn" | "airtel";
export type TransactionStatus =
  | "pending"
  | "verifying"
  | "completed"
  | "failed"
  | "refunded";

export type PaymentTransaction = {
  id: string;
  phone: string;
  packageId: string;
  packageName: string;
  amount: number;
  provider: PaymentProvider;
  status: TransactionStatus;
  createdAt: string;
  reference: string;
  deviceId: string;
};

export type Session = {
  id: string;
  phone: string;
  packageName: string;
  expiresAt: string;
  macAddress: string;
  voucherCode: string;
  status: "active" | "expired" | "queued";
};

export type DashboardMetric = {
  label: string;
  value: string;
  change: string;
};
