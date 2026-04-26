import { PaymentProvider } from "@/lib/types";

export type PaymentInitiationInput = {
  phone: string;
  amount: number;
  provider: PaymentProvider;
  reference: string;
  packageId: string;
};

export type PaymentInitiationResult = {
  provider: PaymentProvider;
  status: "queued";
  checkoutRequestId: string;
  message: string;
};

export interface MobileMoneyProvider {
  initiatePayment(input: PaymentInitiationInput): Promise<PaymentInitiationResult>;
  verifyTransaction(reference: string): Promise<{ status: "completed" | "pending" | "failed" }>;
}

class MockMTNProvider implements MobileMoneyProvider {
  async initiatePayment(input: PaymentInitiationInput) {
    return {
      provider: input.provider,
      status: "queued" as const,
      checkoutRequestId: `mtn-${input.reference}`,
      message: "MTN collection request sent to customer handset."
    };
  }

  async verifyTransaction() {
    return { status: "completed" as const };
  }
}

class MockAirtelProvider implements MobileMoneyProvider {
  async initiatePayment(input: PaymentInitiationInput) {
    return {
      provider: input.provider,
      status: "queued" as const,
      checkoutRequestId: `airtel-${input.reference}`,
      message: "Airtel push prompt dispatched."
    };
  }

  async verifyTransaction() {
    return { status: "completed" as const };
  }
}

export function getPaymentProvider(provider: PaymentProvider): MobileMoneyProvider {
  if (provider === "mtn") {
    return new MockMTNProvider();
  }

  return new MockAirtelProvider();
}
