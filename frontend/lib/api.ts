const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL ?? "http://localhost:4000/api/v1";

export async function fetchPackages() {
  const response = await fetch(`${API_BASE_URL}/packages`, {
    next: { revalidate: 60 }
  });

  if (!response.ok) {
    throw new Error("Failed to fetch packages");
  }

  return response.json();
}

export async function initiatePayment(payload: {
  phone: string;
  packageId: string;
  provider: "mtn" | "airtel";
  deviceId: string;
  macAddress?: string;
  captiveToken?: string;
}) {
  const response = await fetch(`${API_BASE_URL}/payments/initiate`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify(payload)
  });

  if (!response.ok) {
    throw new Error("Failed to initiate payment");
  }

  return response.json();
}

export async function fetchTransactionStatus(reference: string) {
  const response = await fetch(`${API_BASE_URL}/payments/transactions/${reference}`, {
    cache: "no-store"
  });

  if (!response.ok) {
    throw new Error("Failed to fetch transaction status");
  }

  return response.json();
}
