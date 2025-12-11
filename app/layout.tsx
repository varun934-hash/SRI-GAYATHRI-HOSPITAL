import "./globals.css";
import { ReactNode } from "react";
import Header from "./components/Header";
import Footer from "./components/Footer";

// ✅ SEO Metadata
export const metadata = {
  title: "Sri Gayathri Hospital - Compassionate 24/7 Healthcare Services",
  description:
    "Sri Gayathri Hospital offers compassionate 24/7 healthcare with expert doctors in general medicine, gynecology, pediatrics, and surgery.",
  keywords: [
    "Sri Gayathri Hospital",
    "Best hospital in Telangana",
    "24/7 healthcare services",
    "General medicine",
    "Gynecology",
    "Pediatrics",
    "Surgery",
    "Emergency care",
  ],
  openGraph: {
    title: "Sri Gayathri Hospital",
    description:
      "Your trusted healthcare partner offering 24/7 services with expert doctors.",
    url: "https://www.srigayathrihospital.com", // replace with your real domain
    siteName: "Sri Gayathri Hospital",
    images: [
      {
        url: "/hospital-banner.jpg", // upload your banner image in public folder
        width: 1200,
        height: 630,
        alt: "Sri Gayathri Hospital",
      },
    ],
    locale: "en_IN",
    type: "website",
  },
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <head>
        {/* ✅ Basic SEO */}
        <meta name="robots" content="index, follow" />
        <meta name="author" content="Sri Gayathri Hospital" />
      </head>
      <body>
        <Header />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}