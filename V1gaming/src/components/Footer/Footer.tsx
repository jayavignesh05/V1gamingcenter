import { MapPin, Mail, Phone, Gamepad2 } from "lucide-react";
import Link from "next/link";
import { FaInstagram, FaWhatsapp } from "react-icons/fa";
import Image from "next/image";

export default function Footer() {
  const links = [
    { name: "Home", path: "/" },
    { name: "Gaming Zones", path: "/zones" },
    { name: "VIP Lounge", path: "/lounge" },
    { name: "Cafe", path: "/cafe" },
    { name: "Gallery", path: "/gallery" },
    { name: "Sales & Services", path: "/sales-service" },
    { name: "Feedback", path: "https://maps.app.goo.gl/EMnAZ5Kd7Yp7dCUr8" },
  ];

  return (
    <footer className="bg-[#111111] border-t border-white/5 pt-16 pb-8 relative z-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">

          <div className="col-span-1 md:col-span-1">
            <Link href="/" className="flex items-center gap-1 mb-4">
              <Image
                src="/images/V1logo.png"
                alt="V1 Gaming Logo"
                width={48}
                height={48}
                className="h-12 w-12 object-contain flex-shrink-0"
              />
              <span className="font-heading font-black text-xl tracking-wider text-white uppercase leading-none">
                <span className="text-white">V</span>
                <span className="text-[#DC2626]">1</span>
                <span className="text-white">gaming</span>
                <span className="text-[#DC2626]">cafe</span>
              </span>
            </Link>
            <p className="text-gray-400 text-sm font-medium mb-6">
              Chennai&apos;s Premier Destination for Esports Excellence.
            </p>
            <div className="flex items-center gap-4">
              <a href="https://www.instagram.com/v1gamingcafe/" target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full bg-[#000000] flex items-center justify-center text-gray-400 hover:text-[#DC2626] hover:shadow-[0_0_15px_rgba(220,38,38,0.3)] transition-all">
                <FaInstagram className="w-5 h-5" />
              </a>
              <a href="https://wa.me/919092095300" target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full bg-[#000000] flex items-center justify-center text-gray-400 hover:text-[#25D366] hover:shadow-[0_0_15px_rgba(37,211,102,0.3)] transition-all">
                <FaWhatsapp className="w-5 h-5" />
              </a>
            </div>
          </div>

          <div>
            <h4 className="font-heading font-black text-white uppercase mb-6 tracking-widest">Quick Links</h4>
            <ul className="space-y-3">
              {links.map((link) => (
                <li key={link.name}>
                  {link.path.startsWith("http") ? (
                    <a
                      href={link.path}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-gray-400 hover:text-[#DC2626] text-sm font-medium transition-colors"
                    >
                      {link.name}
                    </a>
                  ) : (
                    <Link href={link.path} className="text-gray-400 hover:text-[#DC2626] text-sm font-medium transition-colors">
                      {link.name}
                    </Link>
                  )}
                </li>
              ))}
            </ul>
          </div>

          <div className="col-span-1 md:col-span-2">
            <h4 className="font-heading font-black text-white uppercase mb-6 tracking-widest">Find Us</h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3 text-gray-400 text-sm font-medium">
                <MapPin className="w-5 h-5 text-[#00D4FF] flex-shrink-0" />
                <a
                  href="https://maps.app.goo.gl/EMnAZ5Kd7Yp7dCUr8"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#00D4FF] transition-colors"
                >
                  98, 1st Floor, Red Hills Rd, Akbar Nagar,<br />
                  Kalpalayam, Chennai, Tamil Nadu 600099<br />
                  <span className="text-xs text-gray-500 font-bold uppercase">(Landmark: Lenskart Building)</span>
                </a>
              </li>
              <li className="flex items-center gap-3 text-gray-400 text-sm font-medium">
                <Phone className="w-5 h-5 text-[#DC2626] flex-shrink-0" />
                <a href="tel:+919092095300" className="hover:text-[#DC2626] transition-colors">+91 90920 95300</a>
              </li>
              <li className="flex items-center gap-3 text-gray-400 text-sm font-medium">
                <Mail className="w-5 h-5 text-[#FF006E] flex-shrink-0" />
                <a href="mailto:V1gamingcafevv@gmail.com" className="hover:text-[#FF006E] transition-colors">V1gamingcafevv@gmail.com</a>
              </li>
            </ul>
          </div>

        </div>

        <div className="pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-4 text-sm font-medium text-gray-500">
          <p>
            &copy; {new Date().getFullYear()} V1gaming Center. All rights reserved.{" "}
            <Link href="/admin" className="hover:text-white/40 transition-colors ml-1" title="Admin Portal">
              ⚙
            </Link>
          </p>
          <p className="flex items-center gap-2">Built with passion for gamers <Gamepad2 className="w-4 h-4 text-[#FF006E]" /></p>
        </div>
      </div>
    </footer>
  );
}
