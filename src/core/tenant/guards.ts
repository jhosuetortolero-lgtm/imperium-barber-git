import { MembershipRole } from "@prisma/client";
import { prisma } from "@/core/db/prisma";

export async function assertTenantMembership(userId: string, tenantId: string, acceptedRoles?: MembershipRole[]) {
  const membership = await prisma.membership.findFirst({
    where: {
      userId,
      tenantId,
      ...(acceptedRoles ? { role: { in: acceptedRoles } } : {})
    }
  });

  if (!membership) {
    throw new Error("Unauthorized tenant access.");
  }

  return membership;
}
