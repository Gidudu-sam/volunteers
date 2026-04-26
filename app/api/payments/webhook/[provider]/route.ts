import { NextResponse } from "next/server";
import { activateHotspotSession } from "@/lib/hotspot";
import { getPaymentProvider } from "@/lib/payments/providers";
import { PaymentProvider } from "@/lib/types";

export async function POST(request: Request, context: { params: Promise<{ provider: string }> }) {
  const { provider } = await context.params;
  const payload = await request.json();
  const adapter = getPaymentProvider(provider as PaymentProvider);
  const verification = await adapter.verifyTransaction(payload.reference);

  if (verification.status !== "completed") {
    return NextResponse.json({
      status: verification.status,
      action: "awaiting-payment"
    });
  }

  const activation = await activateHotspotSession({
    transactionReference: payload.reference,
    packageId: payload.packageId,
    phone: payload.phone,
    deviceId: payload.deviceId,
    macAddress: payload.macAddress
  });

  return NextResponse.json({
    status: "completed",
    activation
  });
}
