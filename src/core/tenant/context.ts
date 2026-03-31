import { headers } from "next/headers";
import { prisma } from "@/core/db/prisma";

export async function resolveTenantContext() {
  const requestHeaders = await headers();
  const tenantSlug = requestHeaders.get("x-tenant-slug");

  if (!tenantSlug) {
    return null;
  }

  return prisma.tenant.findUnique({
    where: { slug: tenantSlug },
    include: {
      tenantSettings: true,
      localeSettings: true,
      currencySettings: true,
      subscription: {
        include: {
          plan: true
        }
      }
    }
  });
}
