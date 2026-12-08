import { useCallback, useEffect, useState } from "react";
import Reveal from "@/components/site/Reveal";
import InquiryForm from "@/components/site/InquiryForm";
import Scheduler from "@/components/site/Scheduler";
import { site } from "@/lib/site-data";
import { createAppointment, createInquiry, getAvailability } from "@/lib/server-fns";

export default function BookingSection() {
  const [bookedSlots, setBookedSlots] = useState([]);

  const refreshAvailability = useCallback(() => {
    getAvailability()
      .then((result) => setBookedSlots(result?.slots || []))
      .catch(() => setBookedSlots([]));
  }, []);

  useEffect(() => {
    refreshAvailability();
  }, [refreshAvailability]);

  const handleInquiry = async (form) => {
    await createInquiry({
      data: {
        firstName: form.firstName,
        lastName: form.lastName,
        phone: form.phone,
        email: form.email,
        service: form.service,
        message: form.message || "",
      },
    });
  };

  const handleSchedule = async (payload) => {
    const result = await createAppointment({ data: payload });
    refreshAvailability();
    return result;
  };

  return (
    <section
      id="booking"
      className="scroll-mt-24 border-t border-ink/15 bg-background py-20 sm:py-28"
    >
      <div className="shell">
        <Reveal className="max-w-3xl">
          <div className="flex items-center gap-4">
            <span className="font-heading text-3xl leading-none text-clay">07.</span>
            <span className="eyebrow">Consultation</span>
          </div>
          <h2 className="mt-5 font-heading text-[2.15rem] leading-[1.08] text-ink sm:text-5xl">
            Ready to Stop Searching and Start Living?
          </h2>
          <p className="mt-5 max-w-xl text-ink/65">
            Send a note or book a time directly. First home or fifth move, the conversation starts the
            same way — with what you actually want.
          </p>
        </Reveal>

        <div className="mt-12 grid items-start gap-6 lg:grid-cols-2 lg:gap-8">
          <InquiryForm submit={handleInquiry} />
          <Scheduler submit={handleSchedule} bookedSlots={bookedSlots} />
        </div>

        <Reveal className="mt-8 flex flex-col gap-2 border-t border-ink/15 pt-6 font-body text-[13px] text-ink/60 sm:flex-row sm:items-center sm:justify-between">
          <p>Prefer to talk it through? Call or text {site.phone}.</p>
          <p>
            Or email{" "}
            <a
              href={`mailto:${site.email}`}
              className="text-ink underline decoration-clay/40 underline-offset-4 hover:decoration-clay"
            >
              {site.email}
            </a>
          </p>
        </Reveal>
      </div>
    </section>
  );
}