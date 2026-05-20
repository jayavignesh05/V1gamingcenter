import type { Metadata } from "next";
import AdminClient from "./AdminClient";

export const metadata: Metadata = {
  title: "Admin Command Center | V1 Gaming Center Chennai",
  description: "Secure administrator console and server telemetry HUD for V1 Gaming Center, Redhills, Chennai. Adjust credentials and monitor database nodes.",
  robots: {
    index: false,
    follow: false,
  },
};

export default function AdminPage() {
  return <AdminClient />;
}
