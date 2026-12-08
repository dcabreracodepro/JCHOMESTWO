import { createFileRoute } from "@tanstack/react-router";
import LegalPage, { LegalBlock } from "@/components/site/LegalPage";

export const Route = createFileRoute("/terms")({
  component: AccessibilityPage,
  head: () => ({
    meta: [
      { title: "Accessibility Statement | Jackie Chang" },
      {
        name: "description",
        content:
          "Our commitment to keeping the Jackie Chang real estate website usable for everyone, and how to request help or an alternate format.",
      },
    ],
  }),
});

function AccessibilityPage() {
  return (
    <LegalPage label="Legal" title="Accessibility Statement" updated="December 2026">
      <LegalBlock heading="Our commitment">
        <p>
          Everyone deserves to be able to research a home. This site is designed to follow the Web
          Content Accessibility Guidelines (WCAG) 2.1 Level AA, and accessibility is considered whenever
          the site changes.
        </p>
      </LegalBlock>

      <LegalBlock heading="What is in place">
        <p>
          Body text meets AA contrast against its background, form fields keep visible labels rather
          than placeholder-only labels, interactive controls are reachable and usable with a keyboard,
          focus outlines are visible, buttons and calendar days are sized for easy tapping, and motion
          is reduced automatically when your device asks for it.
        </p>
      </LegalBlock>

      <LegalBlock heading="Known limitations">
        <p>
          Third-party listing photography and embedded media are outside our direct control. If any part
          of this site is difficult to use with a screen reader, keyboard, or magnification, please tell
          us and we will address it.
        </p>
      </LegalBlock>

      <LegalBlock heading="Request an accommodation">
        <p>
          We are glad to walk through any property, listing detail or form by phone, in English or
          Spanish. Contact details are listed in the footer of this site, and reasonable
          accommodations are provided on request.
        </p>
      </LegalBlock>
    </LegalPage>
  );
}