import Layout from "@/Components/Layout";
import MaintenanceClient from "./MaintenanceClient";

export const metadata = {
  title: "Website Maintenance Plans | Monthly Security, Backup & Updates - SenaKri X",
  description:
    "SenaKri X ke affordable monthly website maintenance plans ke saath apni site ko 24/7 fast, secure aur updated rakhein. Daily backups, bug fixes aur speed optimization shamil.",
  keywords: [
    "website maintenance plans India",
    "monthly website care",
    "website support and security",
    "WordPress Nextjs maintenance",
    "SenaKri X maintenance",
  ],
  openGraph: {
    title: "Monthly Website Maintenance Plans - SenaKri X",
    description:
      "24/7 uptime monitoring, security patches, backups aur regular content updates.",
    type: "website",
  },
};

export default function WebsiteMaintenancePage() {
  return (
    <Layout>
      <MaintenanceClient />
    </Layout>
  );
}