import Layout from "@/Components/Layout";
import ConsultationClient from "./ConsultationClient";

export const metadata = {
  title: "Book Free Consultation | 1-on-1 Strategy Call - SenaKri X",
  description:
    "SenaKri X ke web development aur AI experts ke saath 30-minute free 1-on-1 consultation call book karein. Apna project roadmap aur budget discuss karein.",
  keywords: [
    "free web consultation",
    "book digital agency call",
    "SenaKri X consultation",
    "website strategy call India",
    "AI business consultation",
  ],
  openGraph: {
    title: "Free 1-on-1 Consultation - SenaKri X",
    description: "Apna slot select karein aur experts se direct baat karein.",
    type: "website",
  },
};

export default function FreeConsultationPage() {
  return (
    <Layout>
      <ConsultationClient />
    </Layout>
  );
}