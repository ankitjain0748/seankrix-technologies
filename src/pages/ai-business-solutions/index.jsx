import Layout from "@/Components/Layout";
import AiSolutionsClient from "./AiSolutionsClient";

export const metadata = {
  title: "AI Business Solutions & Automation | Chatbots & Workflows - SenaKri X",
  description:
    "SenaKri X ke AI Business Solutions se apna kaam automate karein — 24/7 AI Customer Support Chatbot, WhatsApp Lead Automation, Custom AI Agents aur Data Analytics tools.",
  keywords: [
    "AI business solutions India",
    "AI automation agency",
    "WhatsApp AI chatbot",
    "custom AI agents for business",
    "SenaKri X AI solutions",
  ],
  openGraph: {
    title: "AI Business Solutions - SenaKri X",
    description:
      "AI Chatbots, Workflow Automation aur Smart Business Tools jo aapka time aur paisa bachayein.",
    type: "website",
  },
};

export default function AiBusinessSolutionsPage() {
  return (
    <Layout>
      <AiSolutionsClient />
    </Layout>
  );
}