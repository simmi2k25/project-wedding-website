import type { Metadata } from "next";
import { LegalDraft } from "@/components/marketing/legal-draft";

export const metadata: Metadata = { title: "Terms", robots: { index: false } };

export default function TermsPage() {
  return (
    <LegalDraft
      title="Terms of service"
      intro="The terms will explain what you get with each package, what you're responsible for, and how we look after your invitation."
      topics={[
        {
          heading: "Your account and content",
          points: [
            "You own the words and photos you upload, and confirm you have the right to use them.",
            "Content that is unlawful or abusive isn't allowed and may be removed.",
          ],
        },
        {
          heading: "Packages",
          points: [
            "Each package covers one wedding and is paid once.",
            "How long a published page stays online, and how to extend it.",
            "Limits on functions, photos and guests for each package.",
          ],
        },
        {
          heading: "Service",
          points: [
            "How we handle availability, maintenance and changes to the service.",
            "Business contact details and how to reach support.",
          ],
        },
      ]}
    />
  );
}
