import React from "react";

import Hero from "./Hero";
import Banner from "./Banner";
import AboutAgency from "./AboutAgency";
import OurServices from "./OurServices";
import JoinAgency from "./JoinAgency";
import Expertise from "./Expertise";
import Whychosse from "./Whychosse";
import FeaturesSection from "./FeaturesSection";
import Layout from "@/Components/Layout";

const BASE_URL = "https://www.seankrixtechnologies.com";

export const metadata = {
  metadataBase: new URL(BASE_URL),
  title: "Seankrix Technologies | Website & App Development Company in India",
  description:
    "Seankrix Technologies (Seankrix) is a leading Website Development Company in India providing Custom Website Development, Mobile App Development, eCommerce Solutions, CRM, ERP, SEO, AI Automation, and UI/UX Design.",
  keywords: [
    "Seankrix",
    "Seankrix Technologies",
    "Seankrix Jaipur",
    "Website Development Company India",
    "Best Web Development Company",
    "Custom Website Development",
    "Next.js Development",
    "React JS Development",
    "MERN Stack Development",
    "Mobile App Development",
    "CRM Development",
    "ERP Development",
    "SEO Company India",
    "UI UX Design",
    "Ecommerce Website Development",
  ],
  authors: [{ name: "Seankrix Technologies" }],
  publisher: "Seankrix Technologies",
  alternates: {
    canonical: `${BASE_URL}/`,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  openGraph: {
    locale: "en_IN",
    type: "website",
    siteName: "Seankrix Technologies",
    title: "Seankrix Technologies | Website Development Company in India",
    description:
      "Seankrix Technologies provides Custom Website Development, Mobile Apps, CRM, ERP, AI Solutions, SEO & Software Development Services.",
    url: `${BASE_URL}/`,
    images: [
      {
        url: `${BASE_URL}/og-image.webp`,
        width: 1200,
        height: 630,
        alt: "Seankrix Technologies - Website Development Company in India",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Seankrix Technologies | Website Development Company in India",
    description:
      "Professional Website Development, Mobile App Development, SEO & Software Solutions by Seankrix Technologies.",
    images: [`${BASE_URL}/og-image.webp`],
  },
  other: {
    "geo.region": "IN-RJ",
    "geo.placename": "Jaipur",
    "geo.country": "India",
    "content-language": "en-IN",
  },
};

const schemaData = [
  {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": `${BASE_URL}/#organization`,
    name: "Seankrix Technologies",
    alternateName: ["Seankrix", "Seankrix Tech"],
    url: BASE_URL,
    logo: `${BASE_URL}/seankrix_technologieslogo.png`,
    image: `${BASE_URL}/og-image.webp`,
    email: "info@seankrixtechnologies.com",
    telephone: "+91-8824744976",
    description:
      "Seankrix Technologies (Seankrix) is a leading Website Development Company in India specializing in Website Development, Mobile App Development, CRM, ERP, SEO, UI/UX Design, Cloud Solutions, and AI Automation.",
    sameAs: [
      "https://www.linkedin.com/in/seankrix-technologies-73b269407/",
      "https://www.instagram.com/seankrix_technologies_/",
      "https://www.facebook.com/profile.php?id=61589234190650",
      "https://www.youtube.com/@seankrix-technologies",
      "https://github.com/ankitkumarjain0748-cell",
    ],
    contactPoint: {
      "@type": "ContactPoint",
      telephone: "+91-8824744976",
      contactType: "Customer Support",
      areaServed: "IN",
      availableLanguage: ["English", "Hindi"],
    },
    founder: [
      { "@id": `${BASE_URL}/#ankit` },
      { "@id": `${BASE_URL}/#sejal` },
    ],
  },
  {
    "@context": "https://schema.org",
    "@type": "Person",
    "@id": `${BASE_URL}/#ankit`,
    name: "Ankit Kumar Jain",
    jobTitle: "Founder & Full Stack MERN Developer",
    url: `${BASE_URL}/ankit-kumar-jain`,
    worksFor: { "@id": `${BASE_URL}/#organization` },
    knowsAbout: [
      "React.js",
      "Next.js",
      "Node.js",
      "Express.js",
      "MongoDB",
      "MySQL",
      "REST API",
      "SEO",
      "MERN Stack",
      "Software Development",
    ],
  },
  {
    "@context": "https://schema.org",
    "@type": "Person",
    "@id": `${BASE_URL}/#sejal`,
    name: "Sejal Jain",
    jobTitle: "Co-Founder",
    url: `${BASE_URL}/sejal-jain`,
    worksFor: { "@id": `${BASE_URL}/#organization` },
  },
  {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${BASE_URL}/#website`,
    url: BASE_URL,
    name: "Seankrix Technologies",
    alternateName: "Seankrix",
    publisher: { "@id": `${BASE_URL}/#organization` },
  },
  {
    "@context": "https://schema.org",
    "@type": "WebPage",
    "@id": `${BASE_URL}/#webpage`,
    url: `${BASE_URL}/`,
    name: "Seankrix Technologies | Website Development Company in India",
    isPartOf: { "@id": `${BASE_URL}/#website` },
    about: { "@id": `${BASE_URL}/#organization` },
    description:
      "Professional Website Development, Mobile App Development, SEO, CRM, ERP, Cloud & Software Development Services.",
  },
  {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    "@id": `${BASE_URL}/#localbusiness`,
    name: "Seankrix Technologies",
    alternateName: "Seankrix",
    image: `${BASE_URL}/seankrix_technologieslogo.png`,
    url: BASE_URL,
    telephone: "+91-8824744976",
    email: "info@seankrixtechnologies.com",
    priceRange: "₹₹",
    address: {
      "@type": "PostalAddress",
      streetAddress: "House No. 2, Jain Mohan Badi, Near Surajpole Gate",
      addressLocality: "Jaipur",
      addressRegion: "Rajasthan",
      postalCode: "302003",
      addressCountry: "IN",
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: 26.9239,
      longitude: 75.8267,
    },
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
        opens: "09:00",
        closes: "18:00",
      },
    ],
    areaServed: ["India", "United States", "United Kingdom", "Canada", "Australia", "UAE"],
  },
  {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    "@id": `${BASE_URL}/#service`,
    name: "Seankrix Technologies",
    url: BASE_URL,
    provider: { "@id": `${BASE_URL}/#organization` },
    serviceType: [
      "Website Development",
      "Web Application Development",
      "Mobile App Development",
      "React JS Development",
      "Next.js Development",
      "MERN Stack Development",
      "Ecommerce Development",
      "CRM Development",
      "ERP Development",
      "AI Business Solutions",
      "UI UX Design",
      "SEO Services",
      "Cloud Solutions",
    ],
  },
];

export default function Page() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schemaData) }}
      />
      <Layout>
        <Hero />
        <Banner />
        <AboutAgency />
        <OurServices />
        <Whychosse />
        <FeaturesSection />
        <Expertise />
        <JoinAgency />
      </Layout>
    </>
  );
}