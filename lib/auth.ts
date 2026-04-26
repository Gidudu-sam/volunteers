import { Role } from "@/lib/types";

export type AdminUser = {
  id: string;
  email: string;
  role: Role;
  displayName: string;
};

export async function getCurrentAdmin(): Promise<AdminUser> {
  return {
    id: "admin-demo",
    email: "owner@wifipay.app",
    role: "owner",
    displayName: "Grace Namusoke"
  };
}

export function canManageBilling(role: Role) {
  return role === "owner";
}
