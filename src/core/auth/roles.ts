import { MembershipRole } from "@prisma/client";

export const rolePermissions = {
  [MembershipRole.PLATFORM_SUPER_ADMIN]: ["platform:*", "tenant:*", "billing:*", "reporting:*"],
  [MembershipRole.TENANT_ADMIN]: ["tenant:read", "tenant:write", "billing:read", "team:*", "appointment:*", "service:*", "ai:tenant"],
  [MembershipRole.BARBER]: ["appointment:own", "availability:own", "ai:operational"],
  [MembershipRole.CUSTOMER]: ["appointment:self", "profile:self", "ai:self-service"]
} as const;

export function hasPermission(role: MembershipRole, permission: string) {
  const permissions = rolePermissions[role] ?? [];
  return permissions.includes(permission as never) || permissions.includes("tenant:*" as never) || permissions.includes("appointment:*" as never);
}
