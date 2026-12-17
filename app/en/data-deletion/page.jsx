import DataDeletionView from "@/components/views/DataDeletionView.jsx";
import { buildMetadata } from "@/lib/seo.mjs";

export const metadata = buildMetadata({
  lang: "en",
  path: "/en/data-deletion/",
  title: "Account & Data Deletion",
  description: "Official account and personal data deletion portal for TuCu Studio games on Google Play, App Store, and Web.",
});

export default function EnDataDeletionPage() {
  return <DataDeletionView lang="en" />;
}
