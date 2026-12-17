import type { Metadata } from "next";
import { LegalDraft } from "@/components/marketing/legal-draft";

export const metadata: Metadata = { title: "Refund policy", robots: { index: false } };

export default function RefundPolicyPage() {
  return (
    <LegalDraft
      title="Refund and cancellation policy"
      intro="You'll know exactly when a refund applies before you pay."
      topics={[
        {
          heading: "Before you publish",
          points: [
            "When you can cancel a package you haven't used yet, and how quickly refunds arrive.",
          ],
        },
        {
          heading: "After you publish",
          points: [
            "What happens once your invitation is live and shared.",
            "Upgrades, and how unused value is handled.",
          ],
        },
        {
          heading: "How to ask",
          points: ["The support contact and the information we'll need to help."],
        },
      ]}
    />
  );
}
