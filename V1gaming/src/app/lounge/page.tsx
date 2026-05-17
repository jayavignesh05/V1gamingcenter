import type { Metadata } from "next";
import LoungeClient from "./LoungeClient";

export const metadata: Metadata = {
  title: "VIP Lounge & Private Gaming Rooms in Redhills, Chennai",
  description:
    "Book V1 Gaming Center's private VIP lounge on Red Hills Road, Chennai. High-end PS5 zones, 85-inch 4K HDR displays, cozy recliners, and private party spaces in Redhills.",
  keywords: [
    "VIP gaming lounge Redhills",
    "private gaming room Redhills",
    "celebration gaming lounge Redhills",
    "Celebrations Lounge Chennai Redhills",
    "private PS5 room Redhills",
    "gaming birthday party Redhills",
    "group gaming room Kalpalayam Chennai",
  ],
  alternates: { canonical: "/lounge" },
  openGraph: {
    title: "VIP Lounge & Private Rooms in Redhills | V1 Gaming Center",
    description:
      "Private gaming experience with 85-inch 4K displays, recliners & surround sound. Perfect for celebrations & corporate events in Redhills, Chennai.",
    url: "https://www.v1gamingcafe.com/lounge",
  },
};

export default function LoungePage() {
  return <LoungeClient />;
}
