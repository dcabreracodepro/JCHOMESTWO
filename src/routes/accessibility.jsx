import { createFileRoute } from "@tanstack/react-router";
import LegalPage, { LegalBlock } from "@/components/site/LegalPage";

export const Route = createFileRoute("/accessibility")({
  component: AccessibilityPage,
  head: () => ({
    meta: [
      { title: "Accessibility Statement | Jackie Chang" },
      {
        name: "description",
        content:
          "Our commitment to keeping the Jackie Chang real estate website usable for everyone, and how to request help.",
      },
    ],
  }),
});

function AccessibilityPage() {
  return (
    <LegalPage label="Legal" title="Accessibility Statement" updated="December 2026">
      <LegalBlock heading="Our commitment">
        <p>
          Finding a home is a decision made by everyone in a household, and this website is built to be
          usable by all of them. We aim to meet the Web Content Accessibility Guidelines (WCAG) 2.1 at
          Level AA.
        </p>
      </LegalBlock>

      <LegalBlock heading="What we have built in">
        <p>
          Text and background colors are chosen for strong contrast, body text is set at a comfortable
          size, every interactive element has a visible focus outline, form fields keep permanent
          labels rather than placeholder-only text, appointment slots meet minimum touch target sizes,
          and images carry descriptive alternative text. Animation respects your device's reduced-motion
          setting.
        </p>
      </LegalBlock>

      <LegalBlock heading="Assistive technology">
        <p>
          This site is designed to work with current screen readers, keyboard-only navigation, and
          browser zoom up to 200% without loss of content. The navigation drawer can be opened, used and
          closed with the keyboard alone.
        </p>
      </LegalBlock>

      <LegalBlock heading="Alternative ways to reach us">
        <p>
          If any form, calendar or listing on this site is difficult for you to use, we will gladly take
          the same information by phone and schedule your consultation for you. Phone and email are
          listed in the footer, and conversations are available in English and Spanish.
        </p>
      </LegalBlock>

      <LegalBlock heading="Feedback">
        <p>
          If you encounter a barrier, please let us know what page you were on and what happened. We
          review every report and will respond within five business days.
        </p>
      </LegalBlock>
    </LegalPage>
  );
}