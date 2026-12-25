import Layout from "@/Components/Layout";
import CostCalculatorClient from "./CostCalculatorClient";

export const metadata = {
  title: "Website Cost Calculator | Apne Budget Me Website Banwayein - SenaKri X",
  description:
    "SenaKri X ke free Website Cost Calculator se apne budget aur requirements ke hisab se instant website development price estimate check karein.",
  keywords: [
    "website cost calculator India",
    "website development price",
    "custom website budget estimator",
    "ecommerce website cost",
    "SenaKri X web development",
  ],
  openGraph: {
    title: "Website Cost Calculator - SenaKri X",
    description: "Apne budget aur features ke according instant website cost calculate karein.",
    type: "website",
  },
};

export default function WebsiteCostCalculatorPage() {
  return (
    <Layout>
      <CostCalculatorClient />
    </Layout>
  );
}