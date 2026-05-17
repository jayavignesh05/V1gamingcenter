import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Console Sales & PlayStation Joystick Repair in Redhills",
  description:
    "Buy certified PS5 & PS4 consoles, official accessories, or get ultra-fast PlayStation repair services at V1 Gaming Center, Redhills, Chennai. We fix joystick drift, clean consoles, and calibrate disc drives.",
  keywords: [
    "console sales Redhills",
    "PS5 repair Redhills",
    "PS4 repair Redhills Chennai",
    "joystick drift repair Redhills",
    "PlayStation controller fix Redhills",
    "best gaming console repair Redhills",
    "buy pre-owned PS5 Chennai",
    "console deep clean service Chennai"
  ],
  alternates: { canonical: "/sales-service" },
  openGraph: {
    title: "PlayStation Console Sales & Controller Repair in Redhills | V1 Gaming",
    description:
      "Your premium diagnostics and sales center. Get your joysticks repaired or buy custom PlayStation setups near Redhills, Chennai.",
    url: "https://www.v1gamingcafe.com/sales-service",
  },
};

export default function SalesServiceLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
