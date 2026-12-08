import type { Metadata } from "next";
import ContactPageClient from "./ContactPageClient";

export const metadata: Metadata = {
  title: "Contact — Full-stack Developer",
  description:
    "Get in touch with Nguyen Van Hieu — send a message or connect via GitHub, LinkedIn, or email.",
  keywords: [
    "contact",
    "hire full-stack developer",
    "get in touch",
    "Nguyen Van Hieu",
    "full-stack developer Vietnam",
  ],
  openGraph: {
    title: "Contact — Full-stack Developer | Nguyen Van Hieu",
    description:
      "Get in touch with Nguyen Van Hieu — send a message or connect via GitHub, LinkedIn, or email.",
    url: "/contact",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Nguyen Van Hieu — Full-stack Developer",
      },
    ],
  },
  alternates: {
    canonical: "/contact",
  },
};

export default function ContactPage() {
  return <ContactPageClient />;
}
