import { createFileRoute } from "@tanstack/react-router";
import LegalPage, { LegalBlock } from "@/components/site/LegalPage";

export const Route = createFileRoute("/privacy")({
  component: PrivacyPage,
  head: () => ({
    meta: [
      { title: "Privacy Policy | Jackie Chang" },
      {
        name: "description",
        content:
          "How Jackie Chang collects, uses and protects the information you share through this Orlando real estate website.",
      },
    ],
  }),
});

function PrivacyPage() {
  return (
    <LegalPage label="Legal" title="Privacy Policy" updated="December 2026">
      <LegalBlock heading="Information you share">
        <p>
          When you submit an inquiry or schedule a consultation, we collect your first and last name,
          phone number, email address, the service you are interested in, your message, and the date and
          time of any call you book. We use this information only to respond to you and to prepare for
          your appointment.
        </p>
      </LegalBlock>

      <LegalBlock heading="How it is used">
        <p>
          Your details are used to answer your question, arrange showings or consultations, and follow
          up about properties that match what you described. Booking a call sends a confirmation email
          to you and a matching notification to Jackie Chang.
        </p>
        <p>
          Your information is not sold, rented, or shared with third-party marketers. It may be shared
          with the brokerage, title company, lender or other professionals involved in a transaction you
          have asked us to help with, and where required by law.
        </p>
      </LegalBlock>

      <LegalBlock heading="Retention and access">
        <p>
          Inquiry and appointment records are kept for as long as needed to serve you and to satisfy
          recordkeeping obligations for real estate transactions. To request a copy of the information we
          hold about you, or to have it deleted, contact us at the email address in the footer.
        </p>
      </LegalBlock>

      <LegalBlock heading="Cookies and analytics">
        <p>
          This site does not set advertising cookies or sell visitor data. Basic, aggregated traffic
          measurement may be used to understand which pages are useful.
        </p>
      </LegalBlock>

      <LegalBlock heading="Your choices">
        <p>
          You can ask us to stop contacting you at any time, and you can withdraw a scheduled
          appointment by replying to the confirmation email. Florida residents may have additional
          rights regarding personal information under state law; requests are honored within 45 days.
        </p>
      </LegalBlock>

      <LegalBlock heading="Contact">
        <p>
          Questions about this policy can be sent to Jackie Chang through the contact details listed in
          the footer of this site.
        </p>
      </LegalBlock>
    </LegalPage>
  );
}