import { createFileRoute } from "@tanstack/react-router";
import { z } from "zod";
import {
  createAppointmentRecord,
  sendBookingEmails,
} from "@/lib/booking.server";
import { corsOptions, corsJson } from "@/lib/cors.server";

const appointmentSchema = z.object({
  name: z.string().min(1).max(120),
  email: z.string().email().max(140),
  phone: z.string().min(7).max(40),
  date: z.string().regex(/^\d{4}-\d{2}-\d{2}$/),
  time: z.string().min(4).max(12),
  callType: z.enum(["phone", "video"]),
  dateLabel: z.string().max(80).optional(),
});

export const Route = createFileRoute("/api/appointment")({
  server: {
    handlers: {
      OPTIONS: async () => corsOptions(),
      POST: async ({ request, context }) => {
        let body;
        try {
          body = await request.json();
        } catch {
          return corsJson({ ok: false, error: "Invalid JSON" }, { status: 400 });
        }
        const parsed = appointmentSchema.safeParse(body);
        if (!parsed.success) {
          return corsJson({ ok: false, error: "Invalid input" }, { status: 400 });
        }
        try {
          const base44 = context.getBase44();
          const { dateLabel } = await createAppointmentRecord(base44, parsed.data);
          const emailed = await sendBookingEmails(base44, parsed.data, dateLabel);
          return corsJson({
            ok: true,
            emailed,
            date: parsed.data.date,
            time: parsed.data.time,
            dateLabel,
          });
        } catch (e) {
          const msg = e?.message || "Server error";
          const status = msg.includes("just taken") ? 409 : 500;
          return corsJson({ ok: false, error: msg }, { status });
        }
      },
    },
  },
});