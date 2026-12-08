import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";
import {
  createInquiryRecord,
  createAppointmentRecord,
  getAvailabilitySlots,
  sendBookingEmails,
} from "@/lib/booking.server";

const inquirySchema = z.object({
  firstName: z.string().min(1).max(80),
  lastName: z.string().min(1).max(80),
  phone: z.string().min(7).max(40),
  email: z.string().email().max(140),
  service: z.enum(["Buying", "Selling", "Investing", "Relocation / Leasing"]),
  message: z.string().max(2000).optional(),
});

const appointmentSchema = z.object({
  name: z.string().min(1).max(120),
  email: z.string().email().max(140),
  phone: z.string().min(7).max(40),
  date: z.string().regex(/^\d{4}-\d{2}-\d{2}$/),
  time: z.string().min(4).max(12),
  callType: z.enum(["phone", "video"]),
  dateLabel: z.string().max(80).optional(),
});

export const createInquiry = createServerFn({ method: "POST" })
  .validator(inquirySchema)
  .handler(async ({ data, context }) => {
    await createInquiryRecord(context.getBase44(), data);
    return { ok: true };
  });

export const getAvailability = createServerFn({ method: "GET" }).handler(
  async ({ context }) => {
    const slots = await getAvailabilitySlots(context.getBase44());
    return { slots };
  }
);

export const createAppointment = createServerFn({ method: "POST" })
  .validator(appointmentSchema)
  .handler(async ({ data, context }) => {
    const base44 = context.getBase44();
    const { dateLabel } = await createAppointmentRecord(base44, data);
    const emailed = await sendBookingEmails(base44, data, dateLabel);
    return { ok: true, emailed, date: data.date, time: data.time, dateLabel };
  });