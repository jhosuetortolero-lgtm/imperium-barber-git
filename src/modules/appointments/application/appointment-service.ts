import { prisma } from "@/core/db/prisma";

export async function findBarberConflicts(input: { barberId: string; startsAt: Date; endsAt: Date }) {
  return prisma.appointment.findMany({
    where: {
      barberId: input.barberId,
      status: {
        in: ["PENDING", "CONFIRMED"]
      },
      startsAt: {
        lt: input.endsAt
      },
      endsAt: {
        gt: input.startsAt
      }
    }
  });
}
