import type { Metadata } from "next";
import { Space_Grotesk, Inter } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header/Header";
import Footer from "@/components/Footer/Footer";
import FAB from "@/components/FAB/FAB";
import Script from "next/script";

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
  display: "swap",
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const SITE_URL = "https://www.v1gamingcafe.com";
const SITE_NAME = "V1 Gaming Center";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default:
      "V1 Gaming Center | #1 Gaming Cafe & Esports Lounge in Redhills Chennai",
    template: "%s | V1 Gaming Center Chennai Redhills",
  },
  description:
    "V1 Gaming Center — The ultimate premium gaming center and esports cafe in Redhills, Kalpalayam, Chennai. Experience PS5, VR, simulation racing, VIP celebrations lounge, and live sports screening. Book slots online now!",
  keywords: [
    "gaming center in Redhills",
    "gaming cafe in Redhills",
    "Redhills gaming center",
    "gaming lounge Redhills",
    "gaming parlor Redhills",
    "gaming center Chennai",
    "esports lounge Chennai",
    "PS5 gaming Chennai",
    "PS5 gaming Redhills",
    "VR gaming Redhills",
    "gaming cafe Kalpalayam",
    "gaming lounge Kalpalayam Chennai",
    "gaming lounge Red Hills Road Chennai",
    "esports cafe Chennai",
    "best gaming center Chennai Redhills",
    "V1 Gaming Redhills",
    "book gaming station Redhills",
    "birthday party lounge Redhills",
    "OTT lounge Chennai",
    "private movie theater Redhills",
    "group celebration hall Redhills",
    "esports tournaments Redhills",
  ],
  authors: [{ name: "V1 Gaming Center", url: SITE_URL }],
  creator: "V1 Gaming Center",
  publisher: "V1 Gaming Center",
  alternates: {
    canonical: "/",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: SITE_URL,
    siteName: SITE_NAME,
    title:
      "V1 Gaming Center | #1 Gaming Cafe & Esports Lounge in Redhills, Chennai",
    description:
      "V1 Gaming Center — The absolute best gaming parlor & esports cafe in Redhills, Chennai. Experience PS5, VR, simulation racing, VIP lounge rooms, and celebrations spaces. Book now!",
    images: [
      {
        url: "/images/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "V1 Gaming Center Chennai Redhills — Premium Esports Lounge",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "V1 Gaming Center | #1 Gaming Center in Redhills Chennai",
    description:
      "Top-tier PS5, VR & simulation racing gaming center at Red Hills Road, Kalpalayam, Redhills, Chennai. Book your slots today!",
    images: ["/images/og-image.jpg"],
    creator: "@V1GamingCenter",
    site: "@V1GamingCenter",
  },
  applicationName: SITE_NAME,
  category: "Entertainment",
  verification: {
    google: "YOUR_GOOGLE_SEARCH_CONSOLE_VERIFICATION_CODE",
  },
};

const localBusinessSchema = {
  "@context": "https://schema.org",
  "@type": ["LocalBusiness", "EntertainmentBusiness"],
  "@id": `${SITE_URL}/#organization`,
  name: SITE_NAME,
  url: SITE_URL,
  logo: `${SITE_URL}/images/og-image.jpg`,
  image: `${SITE_URL}/images/og-image.jpg`,
  description:
    "V1 Gaming Center is Chennai's #1 premium esports, gaming cafe, PC/Console repair center, and OTT private theater located at 98, Red Hills Road, Kalpalayam, Redhills, Chennai-600099. We offer PS5, PS4, VR, Simulation, VIP Celebrations Lounge, and in-house cafe experiences.",
  address: {
    "@type": "PostalAddress",
    streetAddress: "98, Red Hills Road, Kalpalayam, Redhills",
    addressLocality: "Chennai",
    addressRegion: "Tamil Nadu",
    postalCode: "600099",
    addressCountry: "IN",
  },
  geo: {
    "@type": "GeoCoordinates",
    latitude: 13.1437,
    longitude: 80.2459,
  },
  openingHoursSpecification: [
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: [
        "Monday",
        "Tuesday",
        "Wednesday",
        "Thursday",
        "Friday",
        "Saturday",
        "Sunday",
      ],
      opens: "10:00",
      closes: "23:00",
    },
  ],
  priceRange: "₹₹",
  servesCuisine: [],
  amenityFeature: [
    { "@type": "LocationFeatureSpecification", name: "PS5 Zone", value: true },
    { "@type": "LocationFeatureSpecification", name: "PS4 Zone", value: true },
    { "@type": "LocationFeatureSpecification", name: "VR Zone", value: true },
    {
      "@type": "LocationFeatureSpecification",
      name: "Simulation Zone",
      value: true,
    },
    {
      "@type": "LocationFeatureSpecification",
      name: "VIP Lounge",
      value: true,
    },
    {
      "@type": "LocationFeatureSpecification",
      name: "Private OTT Theater",
      value: true,
    },
    {
      "@type": "LocationFeatureSpecification",
      name: "PC & Console Repair Services",
      value: true,
    },
    {
      "@type": "LocationFeatureSpecification",
      name: "In-House Cafe",
      value: true,
    },
    {
      "@type": "LocationFeatureSpecification",
      name: "High-Speed WiFi",
      value: true,
    },
    {
      "@type": "LocationFeatureSpecification",
      name: "Online Booking",
      value: true,
    },
  ],
  sameAs: [
    "https://www.instagram.com/v1gamingcenter",
    "https://www.facebook.com/v1gamingcenter",
  ],
  telephone: "+91-9092095300",
  hasMap: `https://www.google.com/maps/search/V1+Gaming+Center+Kalpalayam+Chennai`,
  knowsAbout: [
    "PlayStation 5 Gaming",
    "Virtual Reality VR Arena",
    "Cockpit Racing Simulation",
    "Esports Tournament hosting",
    "VIP celebrations party room",
    "Joystick analogue drift repair",
    "PlayStation console diagnostic servicing",
  ],
  areaServed: [
    { "@type": "AdministrativeArea", name: "Redhills" },
    { "@type": "AdministrativeArea", name: "Kalpalayam" },
    { "@type": "AdministrativeArea", name: "Kolathur" },
    { "@type": "AdministrativeArea", name: "Puzhal" },
    { "@type": "AdministrativeArea", name: "Madhavaram" },
    { "@type": "AdministrativeArea", name: "Chennai" },
  ],
};

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [
    {
      "@type": "Question",
      name: "What is the best premium gaming center and esports cafe in Redhills, Chennai?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "V1 Gaming Center is the ultimate premium esports lounge and gaming cafe in Redhills, Kalpalayam, Chennai-600099. We feature state-of-the-art PS5 & PS4 zones, virtual reality (VR) arenas, high-end cockpit simulation racing rigs, cafe, and private VIP celebration lounges.",
      },
    },
    {
      "@type": "Question",
      name: "How can I book a gaming slot online at V1 Gaming Center Chennai?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "You can instantly reserve a station at V1 Gaming Center by visiting our online booking page at v1gamingcafe.com/booking. Choose your preferred date, select the gaming zone (PS5, PS4, Simulation, VR, or Lounge), pick your hours, and confirm your slot instantly.",
      },
    },
    {
      "@type": "Question",
      name: "Does V1 Gaming Center offer PlayStation controller and console repair in Chennai?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Yes, V1 Gaming Center operates a professional console sales and repair shop in Chennai. We provide rapid diagnostic services, deep system cleaning, thermal paste replacements, and expert joystick analog stick drift repair for PS5 DualSense and PS4 DualShock controllers.",
      },
    },
    {
      "@type": "Question",
      name: "Can I book a private VIP lounge for parties or sports screenings at V1 Gaming Center?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Yes! V1 Gaming Center offers an exclusive private VIP Lounge and Celebrations space equipped with a Majestic high-definition projection, surround sound, and luxuriously upholstered couches. It is ideal for hosting private gaming experiences, birthday, anniversary parties, get together, and live OTT, match screenings.",
      },
    },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      className={`${spaceGrotesk.variable} ${inter.variable} antialiased dark scroll-smooth`}
    >
      <head>
        <link rel="icon" href="/images/V1logo.png" type="image/png" />
        <link rel="apple-touch-icon" href="/images/V1logo.png" />
        <link rel="manifest" href="/site.webmanifest" />

        <meta name="theme-color" content="#DC2626" />
        <meta name="msapplication-TileColor" content="#000000" />

        <meta name="geo.region" content="IN-TN" />
        <meta name="geo.placename" content="Kalpalayam, Chennai" />
        <meta name="geo.position" content="13.1437;80.2459" />
        <meta name="ICBM" content="13.1437, 80.2459" />

        <Script
          id="local-business-schema"
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(localBusinessSchema),
          }}
        />
        <Script
          id="faq-schema"
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
        />
        <Script
          src="https://unpkg.com/@lottiefiles/lottie-player@latest/dist/lottie-player.js"
          strategy="beforeInteractive"
        />
      </head>
      <body
        suppressHydrationWarning
        className="min-h-full flex flex-col bg-[#000000] text-gray-200 font-sans"
      >
        <Header />
        <div className="flex-1">{children}</div>
        <Footer />
        <FAB />
      </body>
    </html>
  );
}
