import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";

// Replace with Jackie's own inbox when her details are confirmed.
const AGENT_EMAIL = "hello@jackiechanghomes.com";
const SITE_URL = "https://live-jackie-orlando.base44.app";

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
    const base44 = context.getBase44();
    await base44.asServiceRole.entities.Inquiry.create({
      first_name: data.firstName,
      last_name: data.lastName,
      phone: data.phone,
      email: data.email,
      service: data.service,
      message: data.message || "",
      status: "new",
    });
    return { ok: true };
  });

export const getAvailability = createServerFn({ method: "GET" }).handler(async ({ context }) => {
  const base44 = context.getBase44();
  const result = await base44.asServiceRole.entities.Appointment.filter(
    { status: "scheduled" },
    { limit: 500 }
  );
  const items = Array.isArray(result) ? result : result?.items || [];
  return {
    slots: items.map((item) => ({
      date: item.appointment_date,
      time: item.appointment_time,
    })),
  };
});

export const createAppointment = createServerFn({ method: "POST" })
  .validator(appointmentSchema)
  .handler(async ({ data, context }) => {
    const base44 = context.getBase44();

    const existing = await base44.asServiceRole.entities.Appointment.filter(
      { appointment_date: data.date, appointment_time: data.time, status: "scheduled" },
      { limit: 1 }
    );
    const existingItems = Array.isArray(existing) ? existing : existing?.items || [];
    if (existingItems.length > 0) {
      throw new Error("That time was just taken. Please choose another slot.");
    }

    const dateLabel = data.dateLabel || data.date;

    await base44.asServiceRole.entities.Appointment.create({
      name: data.name,
      email: data.email,
      phone: data.phone,
      call_type: data.callType,
      appointment_date: data.date,
      appointment_time: data.time,
      date_label: dateLabel,
      status: "scheduled",
    });

    const variables = {
      name: data.name,
      first_name: data.name.split(" ")[0],
      date_label: dateLabel,
      time: data.time,
      call_type: data.callType === "video" ? "Video call" : "Phone call",
      phone: data.phone,
      email: data.email,
      site_url: SITE_URL,
    };

    let emailed = true;
    try {
      await base44.asServiceRole.integrations.Core.SendEmail({
        to: data.email,
        template_name: "ConsultationConfirmation",
        variables,
        category: "transactional",
      });
      await base44.asServiceRole.integrations.Core.SendEmail({
        to: AGENT_EMAIL,
        template_name: "ConsultationNotice",
        variables,
        category: "transactional",
      });
    } catch (error) {
      emailed = false;
    }

    return { ok: true, emailed, date: data.date, time: data.time, dateLabel };
  });