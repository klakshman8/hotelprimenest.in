import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contact Us & Book Rooms - Hotel Prime Nest Kakinada",
  description:
    "Contact Hotel Prime Nest for room bookings and inquiries. Call +91 96669 63799 or book online. Located at Bangudi, Kakinada, Andhra Pradesh. 24/7 reception available.",
  keywords: [
    "hotel booking kakinada",
    "book hotel room kakinada",
    "hotel prime nest contact",
    "kakinada hotel phone number",
    "hotel reservation kakinada",
  ],
  openGraph: {
    title: "Contact & Book | Hotel Prime Nest Kakinada",
    description:
      "Book your room at Hotel Prime Nest Kakinada. Call or book online for instant confirmation.",
  },
  alternates: {
    canonical: "https://hotelprimenest.in/contact",
  },
};

export default function ContactLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
