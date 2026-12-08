import { createFileRoute } from "@tanstack/react-router";
import { getAvailabilitySlots } from "@/lib/booking.server";
import { corsOptions, corsJson } from "@/lib/cors.server";

export const Route = createFileRoute("/api/availability")({
  server: {
    handlers: {
      OPTIONS: async () => corsOptions(),
      GET: async ({ context }) => {
        try {
          const slots = await getAvailabilitySlots(context.getBase44());
          return corsJson({ slots });
        } catch (e) {
          return corsJson({ slots: [] });
        }
      },
    },
  },
});