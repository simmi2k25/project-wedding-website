import type { Metadata } from "next";
import { LegalDraft } from "@/components/marketing/legal-draft";

export const metadata: Metadata = { title: "Privacy", robots: { index: false } };

export default function PrivacyPage() {
  return (
    <LegalDraft
      title="Privacy policy"
      intro="We collect only what an invitation needs, and your guests' details are visible only to you."
      topics={[
        {
          heading: "What we collect",
          points: [
            "Your account details: name, email and a securely hashed password.",
            "Wedding content you add: names, functions, venues, photos and text.",
            "Guest details you or your guests provide: name, phone or email, and RSVP replies.",
            "Payment records from our payment provider. We never see or store card numbers.",
          ],
        },
        {
          heading: "Who can see it",
          points: [
            "Your published page shows only what you choose to publish.",
            "Guest lists and replies are visible only to you and, for support, to authorised staff.",
            "We never sell data or use your photos or guests' details for marketing.",
          ],
        },
        {
          heading: "Retention and your choices",
          points: [
            "How long drafts, guest data and photos are kept after your wedding.",
            "How to export or delete your data, and what we must keep for tax and legal reasons.",
            "The privacy-friendly analytics we use, and what they measure.",
          ],
        },
      ]}
    />
  );
}
