import { z } from "zod";

export const paymentRequestSchema = z.object({
  packageId: z.string().min(1),
  phone: z.string().min(10).max(15),
  provider: z.enum(["mtn", "airtel"]),
  deviceId: z.string().min(3),
  macAddress: z.string().optional()
});
