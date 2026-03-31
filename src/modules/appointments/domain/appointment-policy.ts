type AppointmentPolicyInput = {
  tenantCancellationWindowMin: number;
  tenantRescheduleWindowMin: number;
  appointmentStartsAt: Date;
  now: Date;
};

export function canCancelAppointment(input: AppointmentPolicyInput) {
  const diffMin = Math.floor((input.appointmentStartsAt.getTime() - input.now.getTime()) / 60000);
  return diffMin >= input.tenantCancellationWindowMin;
}

export function canRescheduleAppointment(input: AppointmentPolicyInput) {
  const diffMin = Math.floor((input.appointmentStartsAt.getTime() - input.now.getTime()) / 60000);
  return diffMin >= input.tenantRescheduleWindowMin;
}
