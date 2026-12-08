import { createFileRoute } from "@tanstack/react-router";
import { z } from "zod";
import { createInquiryRecord } from "@/lib/booking.server";
import { corsOptions, corsJson } from "@/lib/cors.server";

const inquirySchema = z.object({
  firstName: z.string().min(1).max(80),
  lastName: z.string().min(1).max(80),
  phone: z.string().min(7).max(40),
  email: z.string().email().max(140),
  service: z.enum(["Buying", "Selling", "Investing", "Relocation / Leasing"]),
  message: z.string().max(2000).optional(),
});

export const Route = createFileRoute("/api/inquiry")({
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
        const parsed = inquirySchema.safeParse(body);
        if (!parsed.success) {
          return corsJson({ ok: false, error: "Invalid input" }, { status: 400 });
        }
        try {
          await createInquiryRecord(context.getBase44(), parsed.data);
          return corsJson({ ok: true });
        } catch (e) {
          return corsJson({ ok: false, error: "Server error" }, { status: 500 });
        }
      },
    },
  },
});