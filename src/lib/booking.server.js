// Shared booking logic used by both the app's server functions (live site)
// and the cross-origin server routes (GitHub Pages static site).

// Replace with Jackie's own inbox when her details are confirmed.
export const AGENT_EMAIL = "hello@jackiechanghomes.com";
export const SITE_URL = "https://jchomestwo.base44.app";

export async function createInquiryRecord(base44, data) {
  await base44.asServiceRole.entities.Inquiry.create({
    first_name: data.firstName,
    last_name: data.lastName,
    phone: data.phone,
    email: data.email,
    service: data.service,
    message: data.message || "",
    status: "new",
  });
}

export async function getAvailabilitySlots(base44) {
  const result = await base44.asServiceRole.entities.Appointment.filter(
    { status: "scheduled" },
    { limit: 500 }
  );
  const items = Array.isArray(result) ? result : result?.items || [];
  return items.map((item) => ({
    date: item.appointment_date,
    time: item.appointment_time,
  }));
}

export async function createAppointmentRecord(base44, data) {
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

  return { dateLabel };
}

export async function sendBookingEmails(base44, data, dateLabel) {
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
  return emailed;
}