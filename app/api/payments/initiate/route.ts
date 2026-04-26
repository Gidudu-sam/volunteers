import { NextResponse } from "next/server";
import { packages } from "@/lib/mock-data";
import { getPaymentProvider } from "@/lib/payments/providers";
import { paymentRequestSchema } from "@/lib/validators";

export async function POST(request: Request) {
  const body = await request.json();
  const payload = paymentRequestSchema.parse(body);
  const selectedPackage = packages.find((item) => item.id === payload.packageId);

  if (!selectedPackage) {
    return NextResponse.json({ error: "Package not found" }, { status: 404 });
  }

  const reference = `WF-${Date.now()}`;
  const provider = getPaymentProvider(payload.provider);
  const result = await provider.initiatePayment({
    phone: payload.phone,
    amount: selectedPackage.price,
    provider: payload.provider,
    reference,
    packageId: selectedPackage.id
  });

  return NextResponse.json({
    transaction: {
      reference,
      packageId: selectedPackage.id,
      amount: selectedPackage.price,
      phone: payload.phone,
      deviceId: payload.deviceId,
      status: "pending"
    },
    gateway: result
  });
}
