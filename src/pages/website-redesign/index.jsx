import Layout from "@/Components/Layout";
import RedesignClient from "./RedesignClient";

export const metadata = {
  title: "Website Redesign Services | Purani Website Ko Modern Banayein - SenaKri X",
  description:
    "Apni slow aur purani website ko SenaKri X ke saath modern, mobile-friendly aur high-converting design me upgrade karein. SEO preservation aur fast loading speed guaranteed.",
  keywords: [
    "website redesign services India",
    "revamp old website",
    "modern UI UX website redesign",
    "Nextjs website migration",
    "SenaKri X redesign",
  ],
  openGraph: {
    title: "Website Redesign Services - SenaKri X",
    description:
      "Purani website ko modern UI, 3x speed aur better Google ranking ke saath revamp karein.",
    type: "website",
  },
};

export default function WebsiteRedesignPage() {
  return (
    <Layout>
      <RedesignClient />
    </Layout>
  );
}