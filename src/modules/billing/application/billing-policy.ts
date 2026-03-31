import { SubscriptionStatus, TenantStatus } from "@prisma/client";

export function deriveTenantStatusFromSubscription(status: SubscriptionStatus): TenantStatus {
  switch (status) {
    case SubscriptionStatus.ACTIVE:
    case SubscriptionStatus.TRIALING:
      return TenantStatus.ACTIVE;
    case SubscriptionStatus.PAST_DUE:
      return TenantStatus.PAST_DUE;
    case SubscriptionStatus.CANCELED:
    case SubscriptionStatus.UNPAID:
      return TenantStatus.SUSPENDED;
    default:
      return TenantStatus.TRIALING;
  }
}
