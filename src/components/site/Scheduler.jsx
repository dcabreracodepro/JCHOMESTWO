import { useEffect, useMemo, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import Reveal from "@/components/site/Reveal";

const BASE_SLOTS = ["10:00 AM", "10:30 AM", "11:00 AM"];
const MORE_SLOTS = ["1:00 PM", "1:30 PM", "2:00 PM", "2:30 PM", "3:00 PM", "3:30 PM"];
const WEEKDAYS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
const MONTHS = [
  "January", "February", "March", "April", "May", "June",
  "July", "August", "September", "October", "November", "December",
];

function easternDate() {
  const parts = new Intl.DateTimeFormat("en-US", {
    timeZone: "America/New_York",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).formatToParts(new Date());
  const get = (type) => Number(parts.find((p) => p.type === type).value);
  return new Date(get("year"), get("month") - 1, get("day"));
}

function easternMinutes() {
  const parts = new Intl.DateTimeFormat("en-US", {
    timeZone: "America/New_York",
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
  }).formatToParts(new Date());
  const get = (type) => Number(parts.find((p) => p.type === type).value);
  return get("hour") * 60 + get("minute");
}

function toKey(date) {
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${date.getFullYear()}-${month}-${day}`;
}

function slotMinutes(slot) {
  const [clock, meridiem] = slot.split(" ");
  const [hourText, minuteText] = clock.split(":");
  let hour = Number(hourText) % 12;
  if (meridiem === "PM") hour += 12;
  return hour * 60 + Number(minuteText);
}

const fieldClass =
  "w-full border-0 border-b border-ink/25 bg-transparent px-0 py-2.5 font-body text-[15px] text-ink placeholder:text-ink/35 focus:border-clay focus:outline-none focus:ring-0";
const labelClass = "block font-body text-[10px] uppercase tracking-[0.2em] text-ink/50";

export default function Scheduler({ bookedSlots = [], submit }) {
  const [today, setToday] = useState("");
  const [nowMinutes, setNowMinutes] = useState(0);
  const [weekOffset, setWeekOffset] = useState(0);
  const [selectedDate, setSelectedDate] = useState("");
  const [callType, setCallType] = useState("video");
  const [slot, setSlot] = useState("");
  const [showMore, setShowMore] = useState(false);
  const [form, setForm] = useState({ name: "", email: "", phone: "" });
  const [status, setStatus] = useState("idle");
  const [emailed, setEmailed] = useState(true);

  useEffect(() => {
    const base = easternDate();
    setToday(toKey(base));
    setSelectedDate(toKey(base));
    setNowMinutes(easternMinutes());
  }, []);

  const days = useMemo(() => {
    if (!today) return [];
    const [year, month, day] = today.split("-").map(Number);
    const start = new Date(year, month - 1, day);
    start.setDate(start.getDate() - start.getDay() + weekOffset * 7);
    return Array.from({ length: 7 }, (_, index) => {
      const current = new Date(start);
      current.setDate(start.getDate() + index);
      const key = toKey(current);
      return {
        key,
        day: current.getDate(),
        weekday: WEEKDAYS[current.getDay()],
        month: current.getMonth(),
        past: key < today,
      };
    });
  }, [today, weekOffset]);

  const rangeLabel =
    days.length > 0
      ? `${MONTHS[days[0].month]} ${days[0].day} – ${MONTHS[days[6].month]} ${days[6].day}, ${days[6].key.slice(0, 4)}`
      : "Loading calendar";

  const slots = showMore ? [...BASE_SLOTS, ...MORE_SLOTS] : BASE_SLOTS;

  const slotTaken = (time) =>
    bookedSlots.some((entry) => entry.date === selectedDate && entry.time === time);

  const slotPast = (time) => selectedDate === today && slotMinutes(time) <= nowMinutes + 60;

  const selectedLabel = (() => {
    if (!selectedDate) return "";
    const [year, month, day] = selectedDate.split("-").map(Number);
    return `${WEEKDAYS[new Date(year, month - 1, day).getDay()]}, ${MONTHS[month - 1]} ${day}`;
  })();

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (!submit || status === "sending") return;
    if (!selectedDate || !slot) {
      setStatus("incomplete");
      return;
    }
    setStatus("sending");
    try {
      const result = await submit({
        name: form.name,
        email: form.email,
        phone: form.phone,
        date: selectedDate,
        time: slot,
        callType,
        dateLabel: selectedLabel,
      });
      setEmailed(result?.emailed !== false);
      setStatus("sent");
    } catch (error) {
      setStatus("error");
    }
  };

  return (
    <Reveal className="border border-ink/15 bg-card p-6 sm:p-8" delay={80}>
      <div className="flex items-start justify-between gap-4">
        <div>
          <h3 className="font-heading text-[1.75rem] leading-tight text-ink">Schedule a call</h3>
          <p className="mt-2 text-[14px] leading-relaxed text-ink/60">
            Pick a 30-minute slot for a phone or video consultation.
          </p>
        </div>
        <span className="shrink-0 border border-ink/20 px-2.5 py-1 font-body text-[9px] uppercase tracking-[0.16em] text-ink/60">
          EST
        </span>
      </div>

      {status === "sent" ? (
        <div className="mt-6 border border-sage/50 bg-sage/10 p-5">
          <p className="font-heading text-xl text-ink">Your call is on the calendar.</p>
          <p className="mt-2 text-[14px] text-ink/65">
            {selectedLabel} at {slot} — {callType === "video" ? "video call" : "phone call"}.{" "}
            {emailed
              ? "A confirmation is on its way to your inbox, and Jackie has been notified."
              : "Your time is reserved — Jackie will confirm by phone shortly."}
          </p>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="mt-6 space-y-6">
          <div>
            <span className={labelClass}>Call type</span>
            <div className="mt-2 grid grid-cols-2 gap-2">
              {[
                { value: "phone", label: "Phone call" },
                { value: "video", label: "Video call" },
              ].map((option) => (
                <button
                  key={option.value}
                  type="button"
                  onClick={() => setCallType(option.value)}
                  className={`h-11 border font-body text-[12px] uppercase tracking-[0.14em] transition-colors ${
                    callType === option.value
                      ? "border-clay bg-clay text-white"
                      : "border-ink/25 text-ink/70 hover:border-ink/50"
                  }`}
                >
                  {option.label}
                </button>
              ))}
            </div>
          </div>

          <div>
            <div className="flex items-center justify-between">
              <span className={labelClass}>Select a day</span>
              <div className="flex items-center gap-1">
                <button
                  type="button"
                  onClick={() => setWeekOffset((value) => Math.max(0, value - 1))}
                  disabled={weekOffset === 0}
                  aria-label="Previous week"
                  className="flex h-8 w-8 items-center justify-center border border-ink/20 text-ink transition-colors hover:bg-ink hover:text-background disabled:opacity-30 disabled:hover:bg-transparent disabled:hover:text-ink"
                >
                  <ChevronLeft className="h-4 w-4" strokeWidth={1.6} />
                </button>
                <button
                  type="button"
                  onClick={() => setWeekOffset((value) => Math.min(8, value + 1))}
                  aria-label="Next week"
                  className="flex h-8 w-8 items-center justify-center border border-ink/20 text-ink transition-colors hover:bg-ink hover:text-background"
                >
                  <ChevronRight className="h-4 w-4" strokeWidth={1.6} />
                </button>
              </div>
            </div>

            <p className="mt-2 font-body text-[12px] text-ink/50">{rangeLabel}</p>

            <div className="mt-3 grid grid-cols-7 gap-1.5">
              {days.map((day) => {
                const active = day.key === selectedDate;
                return (
                  <button
                    key={day.key}
                    type="button"
                    disabled={day.past}
                    onClick={() => {
                      setSelectedDate(day.key);
                      setSlot("");
                      setStatus("idle");
                    }}
                    className={`flex min-h-[62px] flex-col items-center justify-center gap-1 border transition-colors ${
                      active
                        ? "border-clay bg-sand text-ink"
                        : "border-ink/15 text-ink/70 hover:border-ink/40"
                    } ${day.past ? "cursor-not-allowed opacity-35" : ""}`}
                  >
                    <span className="font-body text-[9px] uppercase tracking-[0.14em]">
                      {day.weekday}
                    </span>
                    <span className="font-heading text-lg leading-none">{day.day}</span>
                  </button>
                );
              })}
            </div>
          </div>

          <div>
            <span className={labelClass}>30-minute slots</span>
            <div className="mt-2 grid grid-cols-2 gap-1.5 sm:grid-cols-3">
              {slots.map((time) => {
                const unavailable = slotTaken(time) || slotPast(time);
                const active = slot === time;
                return (
                  <button
                    key={time}
                    type="button"
                    disabled={unavailable}
                    onClick={() => {
                      setSlot(time);
                      setStatus("idle");
                    }}
                    className={`h-11 border font-body text-[12px] tracking-[0.04em] transition-colors ${
                      active
                        ? "border-clay bg-clay text-white"
                        : "border-ink/20 text-ink/75 hover:border-ink/45"
                    } ${unavailable ? "cursor-not-allowed border-dashed opacity-35 line-through" : ""}`}
                  >
                    {time}
                  </button>
                );
              })}
            </div>
            {!showMore ? (
              <button
                type="button"
                onClick={() => setShowMore(true)}
                className="mt-3 font-body text-[11px] uppercase tracking-[0.16em] text-clay underline decoration-clay/40 underline-offset-4 hover:decoration-clay"
              >
                Show more slots
              </button>
            ) : null}
          </div>

          <div className="grid gap-4 sm:grid-cols-3">
            <div>
              <label className={labelClass} htmlFor="callName">
                Name
              </label>
              <input
                id="callName"
                required
                value={form.name}
                onChange={(event) => setForm({ ...form, name: event.target.value })}
                className={fieldClass}
                placeholder="Jordan Rivera"
                autoComplete="name"
              />
            </div>
            <div>
              <label className={labelClass} htmlFor="callEmail">
                Email
              </label>
              <input
                id="callEmail"
                type="email"
                required
                value={form.email}
                onChange={(event) => setForm({ ...form, email: event.target.value })}
                className={fieldClass}
                placeholder="you@email.com"
                autoComplete="email"
              />
            </div>
            <div>
              <label className={labelClass} htmlFor="callPhone">
                Phone
              </label>
              <input
                id="callPhone"
                type="tel"
                required
                value={form.phone}
                onChange={(event) => setForm({ ...form, phone: event.target.value })}
                className={fieldClass}
                placeholder="407-555-0132"
                autoComplete="tel"
              />
            </div>
          </div>

          {status === "incomplete" ? (
            <p className="text-[13px] text-clay">Pick a day and a time slot first.</p>
          ) : null}
          {status === "error" ? (
            <p className="text-[13px] text-clay">
              That slot could not be booked. Please choose another time or call 407-555-0148.
            </p>
          ) : null}

          <button
            type="submit"
            disabled={status === "sending"}
            className="group inline-flex h-12 w-full items-center justify-center gap-3 border border-clay bg-clay px-6 font-body text-[12px] font-medium uppercase tracking-[0.16em] text-white transition-colors duration-300 hover:bg-claydeep disabled:opacity-60"
          >
            {status === "sending" ? "Scheduling…" : "Schedule Call"}
            <span aria-hidden="true" className="transition-transform duration-300 group-hover:translate-x-1">
              &rarr;
            </span>
          </button>
          <p className="text-[11px] leading-relaxed text-ink/45">
            Times shown in Eastern Standard Time. You'll receive a confirmation email, and so will I.
          </p>
        </form>
      )}
    </Reveal>
  );
}