export type ActivationRequest = {
  transactionReference: string;
  packageId: string;
  phone: string;
  deviceId: string;
  macAddress?: string;
};

export type ActivationResult = {
  sessionId: string;
  voucherCode: string;
  hotspotStatus: "provisioned";
  radiusProfile: string;
  connectionEtaSeconds: number;
};

export async function activateHotspotSession(input: ActivationRequest): Promise<ActivationResult> {
  const suffix = input.transactionReference.slice(-5).toUpperCase();

  return {
    sessionId: `ses-${suffix}`,
    voucherCode: `WF-${suffix}-AUTO`,
    hotspotStatus: "provisioned",
    radiusProfile: "standard-hotspot-profile",
    connectionEtaSeconds: 30
  };
}

export function buildHotspotAdapterNotes() {
  return [
    "MikroTik adapter should call RouterOS API to create hotspot user and bind MAC/session.",
    "RADIUS adapter should create Access-Accept attributes with expiry and rate limits.",
    "Fallback captive portal callback should redirect customer to success page after auth."
  ];
}
