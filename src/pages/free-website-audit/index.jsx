import Layout from "@/Components/Layout";
import WebsiteAuditClient from "./WebsiteAuditClient";

export const metadata = {
  title: "Free Website Audit | SEO, Speed & UI Check - SenaKri X",
  description:
    "Apni website ka URL daalein aur SenaKri X se 100% Free Website Audit Report paayein — SEO errors, loading speed, mobile UI aur security check ke saath.",
  keywords: [
    "free website audit India",
    "SEO website checker",
    "website speed audit",
    "website UX review",
    "SenaKri X audit",
  ],
  openGraph: {
    title: "Free Website Audit - SenaKri X",
    description:
      "Pata lagayein aapki website par customers kyun ruk nahi rahe. Free Audit request karein.",
    type: "website",
  },
};

export default function FreeWebsiteAuditPage() {
  return (
    <Layout>
      <WebsiteAuditClient />
    </Layout>
  );
}