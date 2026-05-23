"use client";

import { useState, useEffect } from "react";
import { useSearchParams } from "next/navigation";
import { Gamepad2, Loader2, Zap, CheckCircle2, AlertCircle, Users, Calendar, Check } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { decryptClient, encryptClient } from "@/lib/crypto";

interface Slot {
  time: string;
  status: "available" | "busy" | "past";
}

const DEFAULT_SLOTS = [
  "10:00 AM – 11:00 AM", "11:00 AM – 12:00 PM", "12:00 PM – 01:00 PM", "01:00 PM – 02:00 PM",
  "02:00 PM – 03:00 PM", "03:00 PM – 04:00 PM", "04:00 PM – 05:00 PM", "05:00 PM – 06:00 PM",
  "06:00 PM – 07:00 PM", "07:00 PM – 08:00 PM", "08:00 PM – 09:00 PM", "09:00 PM – 10:00 PM", "10:00 PM – 11:00 PM"
];

/** Stations per zone — names shown to user */
const ZONE_STATIONS: Record<string, string[]> = {
  PS5: ["Station 1", "Station 2"],
  PS4: ["Station 1", "Station 2", "Station 3"],
  Simulation: ["Station 1"],
  VR: ["Station 1", "Station 2"],
  "VIP Lounge": ["Private Lounge", "Celebrations Lounge", "OTT Lounge"],
};

// IST = UTC+5:30 — use this instead of toISOString() which returns UTC
const getISTDateString = (): string => {
  const now = new Date();
  const istOffset = 5.5 * 60 * 60 * 1000; // 5 hrs 30 min in ms
  const istDate = new Date(now.getTime() + istOffset);
  return istDate.toISOString().split("T")[0];
};



export default function Reservation() {
  const [selectedDate, setSelectedDate] = useState<string>(getISTDateString());
  const [selectedSlots, setSelectedSlots] = useState<{ type: string; time: string }[]>([]);
  const [players, setPlayers] = useState(1);
  const [toast, setToast] = useState<{ message: string, type: 'success' | 'error' } | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const searchParams = useSearchParams();
  const [activeTab, setActiveTab] = useState<"PS5" | "PS4" | "Simulation" | "VR" | "VIP Lounge">("PS5");

  useEffect(() => {
    const zone = searchParams.get("zone");
    const validTabs = ["PS5", "PS4", "Simulation", "VR", "VIP Lounge"];
    if (zone === "Pvt Lounge" || zone === "Private Lounge" || zone === "Celebrations Lounge" || zone === "OTT Lounge") {
      setActiveTab("VIP Lounge");
    } else if (zone && validTabs.includes(zone)) {
      setActiveTab(zone as any);
    }
  }, [searchParams]);

  // allBookings[zone][station] = Set of booked time strings
  const [allBookings, setAllBookings] = useState<Record<string, Record<string, Set<string>>>>({});
  const [selectedStation, setSelectedStation] = useState<string>("Station 1");

  const [isLoading, setIsLoading] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const [customerName, setCustomerName] = useState("");
  const [phoneNumber, setPhoneNumber] = useState("");
  const [nameError, setNameError] = useState("");
  const [phoneError, setPhoneError] = useState("");
  const [fetchError, setFetchError] = useState<string | null>(null);

  const validateName = (val: string): string => {
    const v = val.trim();
    if (!v) return "Name is required.";
    if (v.length < 2) return "Name must be at least 2 characters.";
    if (!/^[a-zA-Z\s.]{2,50}$/.test(v)) return "Only letters and spaces allowed.";
    return "";
  };

  const validatePhone = (val: string): string => {
    const v = val.trim().replace(/\s/g, "");
    if (!v) return "Phone number is required.";
    if (!/^[6-9]\d{9}$/.test(v)) return "Enter valid 10-digit Indian mobile (starts 6-9).";
    return "";
  };

  // Returns true if the slot range's start time has already passed (IST)
  const isPastSlot = (date: string, slotTime: string): boolean => {
    const today = getISTDateString();
    if (date !== today) return false;

    const now = new Date();
    // slotTime is "10:00 AM – 11:00 AM" — extract start
    const startTime = slotTime.split(" – ")[0].trim();
    const [timePart, meridiem] = startTime.split(" ");
    const timeParts = timePart.split(":").map(Number);
    let hours = timeParts[0];
    const minutes = timeParts[1];
    if (meridiem === "PM" && hours !== 12) hours += 12;
    if (meridiem === "AM" && hours === 12) hours = 0;

    const slotDate = new Date();
    slotDate.setHours(hours, minutes, 0, 0);
    return now >= slotDate;
  };

  const fetchReservations = async (date: string, retryCount = 1) => {
    setIsLoading(true);
    setFetchError(null);
    try {
      const res = await fetch(`/api/reservations?date=${date}`);

      if (!res.ok) {
        if (res.status === 500 && retryCount > 0) {
          console.warn(`Retrying fetchReservations... (${retryCount} left)`);
          await new Promise(r => setTimeout(r, 1500)); // wait 1.5s for DB to wake up
          return fetchReservations(date, retryCount - 1);
        }
        try {
          const errEnvelope = await res.json();
          const errData = await decryptClient<{ error: string }>(errEnvelope.d);
          throw new Error(errData.error || `Server error ${res.status}`);
        } catch {
          throw new Error(`Failed to load slots (HTTP ${res.status})`);
        }
      }

      const envelope = await res.json();
      const data = await decryptClient<Record<string, string>[]>(envelope.d);

      // Build per-zone per-station booked time sets
      const bookings: Record<string, Record<string, Set<string>>> = {};
      Object.keys(ZONE_STATIONS).forEach(zone => {
        bookings[zone] = {};
        ZONE_STATIONS[zone].forEach(st => { bookings[zone][st] = new Set(); });
      });

      data.forEach((booking: Record<string, string>) => {
        let z = booking.console_id;
        let s = booking.station_id;
        
        if (["Private Lounge", "Celebrations Lounge", "OTT Lounge"].includes(z)) {
          s = z;
          z = "VIP Lounge";
        }

        const t = booking.time_slot;
        if (bookings[z]?.[s]) bookings[z][s].add(t);
      });

      setAllBookings(bookings);
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : "Could not load slot availability";
      console.error("fetchReservations error:", msg);
      setFetchError(msg);
      setAllBookings({});
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchReservations(selectedDate);
    setSelectedSlots([]);
    setPlayers(1);
    setSelectedStation(activeTab === "VIP Lounge" ? "Private Lounge" : "Station 1"); // reset station on date/zone change
  }, [selectedDate, activeTab]);

  useEffect(() => {
    if (toast) {
      const timer = setTimeout(() => setToast(null), 3000);
      return () => clearTimeout(timer);
    }
  }, [toast]);

  const getPrice = (tab: string, numPlayers: number, numHours: number) => {
    if (numHours === 0) return 0;

    let type = tab;
    // Pricing: first hour rate + (extra hours × add-on rate)
    // This gives: PS5 1hr=₹199, 2hr=₹399, 3hr=₹599 etc.
    if (tab === "VIP Lounge") {
      type = selectedStation;
    }

    if (type === "PS5") {
      if (numPlayers === 1) {
        return 199 + (numHours - 1) * 200;
      } else {
        // 4-player rate: ₹150/player/hr
        return numPlayers * (150 * numHours);
      }
    } else if (type === "PS4") {
      if (numPlayers === 1) {
        return 149 + (numHours - 1) * 150;
      } else {
        // 4-player rate: ₹120/player/hr
        return numPlayers * (120 * numHours);
      }
    } else if (type === "Private Lounge") {
      if (numPlayers === 1) {
        return 400 * numHours;
      } else {
        return numPlayers * (200 * numHours);
      }
    } else if (type === "Celebrations Lounge" || type === "OTT Lounge") {
      // 1st hour: ₹3000, add-on hours: ₹2000 each
      return 3000 + (numHours - 1) * 2000;
    } else if (type === "Simulation") {
      return 350 * numPlayers * numHours;
    } else if (type === "VR") {
      return 200 * numPlayers * numHours;
    }

    return 0;
  };


  const handleSlotClick = (type: string, time: string, status: string) => {
    if (status === "available") {
      setSelectedSlots(prev => {
        const exists = prev.find(s => s.time === time && s.type === type);
        if (exists) {
          return prev.filter(s => !(s.time === time && s.type === type));
        } else {
          return [...prev, { type, time }];
        }
      });
    }
    // "past" and "busy" slots — do nothing (button is disabled anyway)
  };

  const handleContinue = () => {
    if (selectedSlots.length === 0) return;
    const nErr = validateName(customerName);
    const pErr = validatePhone(phoneNumber);
    setNameError(nErr);
    setPhoneError(pErr);
    if (nErr || pErr) return;

    setIsModalOpen(true);
  };

  const handleReservation = async () => {
    if (selectedSlots.length === 0) return;
    const nErr = validateName(customerName);
    const pErr = validatePhone(phoneNumber);
    setNameError(nErr);
    setPhoneError(pErr);
    if (nErr || pErr) return;

    setIsSubmitting(true);
    try {
      // Encrypt the entire payload before sending
      const encryptedBody = await encryptClient({
        customer_name: customerName,
        phone_number: phoneNumber,
        booking_date: selectedDate,
        time_slots: selectedSlots.map(s => s.time),
        console_id: activeTab === "VIP Lounge" ? selectedStation : activeTab,
        station_id: activeTab === "VIP Lounge" ? "Station 1" : selectedStation,
        players: players,
        zone_type: activeTab === "VIP Lounge" ? `${selectedStation} Zone` : `${activeTab} Zone`,
        station_name: activeTab === "VIP Lounge" ? selectedStation : `${activeTab} ${selectedStation}`
      });

      const res = await fetch("/api/reservations", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ d: encryptedBody }),
      });

      const envelope = await res.json();
      const data = await decryptClient<{ success?: boolean; error?: string; message?: string }>(envelope.d);

      // ── Handle race condition: slot was booked by someone else just before confirm ──
      if (res.status === 409) {
        // Refresh the slot grid so the newly-booked slot shows as BOOKED
        await fetchReservations(selectedDate);

        // Find which of the selected slots are now taken (parse from error message)
        const takenTimesRaw = data.error?.replace("Slots already booked: ", "") ?? "";
        const takenTimes = takenTimesRaw.split(", ").map(t => t.trim());

        // Remove taken slots from the user's current selection
        setSelectedSlots(prev => prev.filter(s => !takenTimes.includes(s.time)));

        setToast({
          message: `⚠️ Sorry! ${takenTimes.join(", ")} was just booked by someone else. Please pick another slot.`,
          type: "error",
        });
        setIsModalOpen(false); // Close the confirmation modal so they can re-select
        return;
      }

      if (!res.ok) throw new Error(data.error || "Failed to make reservation");

      // Success state!
      setIsSuccess(true);
      setToast({ message: "✅ Booking Confirmed! Opening WhatsApp...", type: "success" });
      fetchReservations(selectedDate); // Refresh slots immediately

      // Automatically open WhatsApp with pre-filled booking details to owner's number
      try {
        const slotsText = selectedSlots.map(s => s.time.split(" – ")[0]).join(", ");
        const totalPrice = getPrice(activeTab, players, selectedSlots.length);
        const message = `🎮 *V1 GAMING CENTER - NEW RESERVATION* 🎮\n\n` +
          `Hello V1 Gaming! I've just successfully booked a gaming session. Here are my details:\n\n` +
          `👤 *Gamer Name:* ${customerName}\n` +
          `📱 *Mobile Number:* ${phoneNumber}\n` +
          `🕹️ *Gaming Zone:* ${activeTab === "VIP Lounge" ? selectedStation : activeTab} Zone\n` +
          `🕹️ *Gaming Station:* ${activeTab === "VIP Lounge" ? selectedStation : `${activeTab} ${selectedStation}`}\n` +
          `📅 *Session Date:* ${selectedDate}\n` +
          `⏰ *Booked Slots:* ${slotsText}\n` +
          `👥 *No. of Players:* ${players} ${players === 1 ? 'Gamer' : 'Gamers'}\n` +
          `💰 *Total Amount:* ₹${totalPrice}\n\n` +
          `Please verify and confirm my slot. Thank you! 🔥`;
        const encodedMessage = encodeURIComponent(message);
        const whatsappUrl = `https://api.whatsapp.com/send?phone=919092095300&text=${encodedMessage}`;
        window.open(whatsappUrl, "_blank");
      } catch (e) {
        console.error("Auto WhatsApp redirect failed:", e);
      }
    } catch (err: unknown) {
      const error = err as Error;
      setToast({ message: error.message || "An error occurred", type: "error" });
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleCloseSuccessModal = () => {
    setIsModalOpen(false);
    setIsSuccess(false);
    setCustomerName("");
    setPhoneNumber("");
    setSelectedSlots([]);
    setPlayers(1);
  };

  const handleWhatsAppShare = () => {
    try {
      const slotsText = selectedSlots.map(s => s.time.split(" – ")[0]).join(", ");
      const totalPrice = getPrice(activeTab, players, selectedSlots.length);
      const message = `🎮 *V1 GAMING CENTER - NEW RESERVATION* 🎮\n\n` +
        `Hello V1 Gaming! I've just successfully booked a gaming session. Here are my details:\n\n` +
        `👤 *Gamer Name:* ${customerName}\n` +
        `📱 *Mobile Number:* ${phoneNumber}\n` +
        `🕹️ *Gaming Zone:* ${activeTab === "VIP Lounge" ? selectedStation : activeTab} Zone\n` +
        `🕹️ *Gaming Station:* ${activeTab === "VIP Lounge" ? selectedStation : `${activeTab} ${selectedStation}`}\n` +
        `📅 *Session Date:* ${selectedDate}\n` +
        `⏰ *Booked Slots:* ${slotsText}\n` +
        `👥 *No. of Players:* ${players} ${players === 1 ? 'Gamer' : 'Gamers'}\n` +
        `💰 *Total Amount:* ₹${totalPrice}\n\n` +
        `Please verify and confirm my slot. Thank you! 🔥`;
      const encodedMessage = encodeURIComponent(message);
      const whatsappUrl = `https://api.whatsapp.com/send?phone=919092095300&text=${encodedMessage}`;
      window.open(whatsappUrl, "_blank");
    } catch (e) {
      console.error("WhatsApp share failed:", e);
    }
  };


  // Compute current station's slots dynamically from allBookings
  const currentSlots: Slot[] = DEFAULT_SLOTS.map(time => {
    if (isPastSlot(selectedDate, time)) return { time, status: "past" };
    
    let isBooked = false;
    if (["Private Lounge", "Celebrations Lounge", "OTT Lounge"].includes(activeTab)) {
      isBooked = (allBookings["Private Lounge"]?.["Station 1"]?.has(time) ?? false) ||
                 (allBookings["Celebrations Lounge"]?.["Station 1"]?.has(time) ?? false) ||
                 (allBookings["OTT Lounge"]?.["Station 1"]?.has(time) ?? false);
    } else {
      isBooked = allBookings[activeTab]?.[selectedStation]?.has(time) ?? false;
    }

    return { time, status: isBooked ? "busy" : "available" };
  });

  return (
    <div className="flex flex-col lg:flex-row gap-6 w-full animate-in fade-in duration-700 relative">

      {/* Toast Notification */}
      {toast && (
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -20 }}
          className={`fixed top-24 left-1/2 -translate-x-1/2 z-[100] flex items-center gap-3 px-6 py-4 rounded-xl shadow-2xl border backdrop-blur-md font-medium text-white ${toast.type === 'success'
            ? 'bg-[#DC2626]/20 border-[#DC2626]/50 shadow-[0_0_30px_rgba(220,38,38,0.3)]'
            : 'bg-red-500/20 border-red-500/50 shadow-[0_0_30px_rgba(239,68,68,0.3)]'
            }`}
        >
          {toast.type === 'success' ? <CheckCircle2 className="text-[#DC2626] w-6 h-6" /> : <AlertCircle className="text-red-400 w-6 h-6" />}
          {toast.message}
        </motion.div>
      )}

      {/* Main Booking Area */}
      <div className="w-full lg:w-2/3 glass-panel p-5 sm:p-8 relative min-h-[500px]">
        {/* Header & Date Picker */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-8 border-b border-white/10 pb-6 gap-6">
          <h3 className="text-2xl font-heading font-black text-white uppercase tracking-widest flex items-center gap-2">
            <Zap className="w-6 h-6 text-[#DC2626]" /> Select Slot
          </h3>
          <div className="relative w-full sm:w-auto">
            <input
              type="date"
              min={getISTDateString()}
              onKeyDown={(e) => e.preventDefault()}
              onClick={(e) => (e.target as HTMLInputElement & { showPicker?: () => void }).showPicker?.()}
              className="w-full bg-[#111111] border border-white/10 rounded-xl p-3 pr-10 text-white focus:outline-none focus:border-[#DC2626] font-medium cursor-pointer [&::-webkit-calendar-picker-indicator]:opacity-0 [&::-webkit-calendar-picker-indicator]:absolute [&::-webkit-calendar-picker-indicator]:inset-0 [&::-webkit-calendar-picker-indicator]:w-full [&::-webkit-calendar-picker-indicator]:cursor-pointer"
              value={selectedDate}
              onChange={(e) => setSelectedDate(e.target.value)}
            />
            <Calendar className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#DC2626] pointer-events-none" />
          </div>
        </div>

        {/* Tabs - Sleek horizontal scroll on mobile, wrap grid on desktop */}
        <div className="flex flex-nowrap overflow-x-auto gap-2 mb-8 pb-3 snap-x [&::-webkit-scrollbar]:h-1.5 [&::-webkit-scrollbar-track]:bg-white/5 [&::-webkit-scrollbar-track]:rounded-full [&::-webkit-scrollbar-thumb]:bg-white/20 hover:[&::-webkit-scrollbar-thumb]:bg-[#DC2626]/80 [&::-webkit-scrollbar-thumb]:rounded-full transition-all -mx-5 px-5 sm:mx-0 sm:px-0 sm:flex-wrap">
          {["PS5", "PS4", "Simulation", "VR", "VIP Lounge"].map((tab) => {
            const tabName = tab === "VIP Lounge" ? "VIP Lounge Zone" : `${tab} Zone`;
            return (
              <button
                key={tab}
                onClick={() => setActiveTab(tab as any)}
                className={`px-6 py-3 font-heading font-bold uppercase text-sm rounded-xl transition-all flex-shrink-0 snap-align-start ${activeTab === tab
                  ? "bg-[#DC2626] text-white shadow-[0_0_15px_rgba(220,38,38,0.4)]"
                  : "bg-[#111111] border border-white/5 text-gray-400 hover:text-white hover:border-[#DC2626]/50"
                  }`}
              >
                {tabName}
              </button>
            );
          })}
        </div>

        {/* ── Station Picker ── */}
        <div className="mb-6">
          <p className="text-xs font-bold uppercase tracking-widest text-gray-500 mb-3">Select Station</p>
          <div className="flex flex-wrap gap-2">
            {(ZONE_STATIONS[activeTab] ?? []).map(station => {
              const allSlotsBooked = DEFAULT_SLOTS.every(t => {
                if (isPastSlot(selectedDate, t)) return true;
                if (activeTab === "VIP Lounge") {
                  return (allBookings["VIP Lounge"]?.["Private Lounge"]?.has(t) ?? false) ||
                         (allBookings["VIP Lounge"]?.["Celebrations Lounge"]?.has(t) ?? false) ||
                         (allBookings["VIP Lounge"]?.["OTT Lounge"]?.has(t) ?? false);
                }
                return allBookings[activeTab]?.[station]?.has(t) ?? false;
              });
              const isActiveStation = selectedStation === station;
              
              let displayStationName = station;
              if (activeTab === "VIP Lounge") {
                 displayStationName = station === "Private Lounge" ? "Private Lounge Zone - PS5 PlayStation" : `${station} Zone`;
              }
              
              return (
                <button
                  key={station}
                  onClick={() => { setSelectedStation(station); setSelectedSlots([]); }}
                  className={`px-4 py-2 text-xs font-black uppercase tracking-wider rounded-xl border transition-all duration-200 ${isActiveStation
                    ? "bg-[#00D4FF]/20 border-[#00D4FF] text-[#00D4FF] shadow-[0_0_12px_rgba(0,212,255,0.3)]"
                    : allSlotsBooked
                      ? "bg-[#0a0a0a] border-red-900/30 text-gray-600 opacity-40 cursor-not-allowed"
                      : "bg-[#111111] border-white/10 text-gray-400 hover:border-[#00D4FF]/50 hover:text-[#00D4FF] cursor-pointer"
                    }`}
                >
                  {displayStationName}
                  {allSlotsBooked && <span className="ml-1 text-[8px]">FULL</span>}
                </button>
              );
            })}
          </div>
        </div>

        {/* Small non-blocking warning if API failed */}
        {!isLoading && fetchError && (
          <div className="flex items-center justify-between gap-3 mb-4 px-3 py-2.5 bg-yellow-900/20 border border-yellow-700/30 rounded-xl">
            <div className="flex items-center gap-2">
              <AlertCircle className="w-4 h-4 text-yellow-500 flex-shrink-0" />
              <span className="text-xs text-yellow-400 font-medium">
                Could not load live data — availability may not be accurate.
              </span>
            </div>
            <button
              onClick={() => fetchReservations(selectedDate)}
              className="text-[10px] font-black uppercase tracking-widest text-yellow-400 border border-yellow-700/50 px-2.5 py-1 rounded-lg hover:bg-yellow-900/40 transition-all flex-shrink-0"
            >
              Retry
            </button>
          </div>
        )}

        {/* custom Lottie animation loader while fetching slots */}
        {isLoading ? (
          <div className="flex flex-col items-center justify-center py-16 min-h-[300px] bg-[#0d0d0d]/40 rounded-2xl border border-white/5 backdrop-blur-sm transform-gpu will-change-transform">
            <lottie-player
              src="/lottie/gaming.json"
              background="transparent"
              speed="1.2"
              style={{ width: "200px", height: "200px" }}
              loop
              autoplay
            ></lottie-player>
            <p className="text-gray-400 font-heading font-black text-xs uppercase tracking-widest animate-pulse mt-4">
              Checking Seat Availability...
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-2 xs:grid-cols-3 sm:grid-cols-4 gap-3 sm:gap-4">
            {currentSlots.map((slot, index) => {
              const isAvailable = slot.status === "available";
              const isPast = slot.status === "past";
              const isBusy = slot.status === "busy";
              const isSelected = selectedSlots.some(s => s.time === slot.time && s.type === activeTab);

              return (
                <button
                  key={`${activeTab}-${index}`}
                  disabled={!isAvailable}
                  onClick={() => handleSlotClick(activeTab, slot.time, slot.status)}
                  className={`relative py-4 px-3 rounded-2xl transition-all duration-200 border flex flex-col items-center justify-center gap-1.5 overflow-hidden group ${isSelected
                    ? "bg-[#16a34a]/20 border-[#22c55e] shadow-[0_0_24px_rgba(34,197,94,0.45)] scale-[1.04]"
                    : isAvailable
                      ? "bg-[#0d0d0d] border-[#22c55e]/20 hover:border-[#22c55e]/70 hover:bg-[#0f1f0f] hover:shadow-[0_0_16px_rgba(34,197,94,0.2)] cursor-pointer"
                      : isPast
                        ? "bg-[#080808] border-white/5 cursor-not-allowed opacity-35"
                        : "bg-[#0d0808] border-red-900/20 cursor-not-allowed opacity-50"
                    }`}
                >
                  {/* Selected glow ring */}
                  {isSelected && (
                    <span className="absolute inset-0 rounded-2xl border border-[#22c55e]/40 animate-pulse pointer-events-none" />
                  )}

                  {/* Start time */}
                  <span className={`text-sm font-black tracking-wide font-heading ${isSelected ? "text-[#22c55e]" :
                    isAvailable ? "text-[#22c55e] group-hover:text-[#4ade80]" :
                      "text-gray-600 line-through"
                    }`}>
                    {slot.time.split(" – ")[0]}
                  </span>

                  {/* Arrow divider */}
                  <span className={`text-[10px] font-bold ${isAvailable ? "text-[#22c55e]/50" : "text-gray-700"
                    }`}>↓</span>

                  {/* End time */}
                  <span className={`text-[11px] font-semibold ${isSelected ? "text-[#22c55e]/80" :
                    isAvailable ? "text-[#22c55e]/60 group-hover:text-[#22c55e]/80" :
                      "text-gray-700 line-through"
                    }`}>
                    {slot.time.split(" – ")[1]}
                  </span>

                  {/* Status badge */}
                  {isPast && (
                    <span className="mt-1 text-[8px] font-black uppercase tracking-widest bg-white/5 text-gray-600 px-2 py-0.5 rounded-full border border-white/10">
                      PAST
                    </span>
                  )}
                  {isBusy && (
                    <span className="mt-1 text-[8px] font-black uppercase tracking-widest bg-red-950/60 text-red-500 px-2 py-0.5 rounded-full border border-red-800/40">
                      FULL
                    </span>
                  )}
                  {isSelected && (
                    <span className="mt-1 text-[8px] font-black uppercase tracking-widest bg-[#22c55e]/20 text-[#22c55e] px-2 py-0.5 rounded-full border border-[#22c55e]/40">
                      ✓ SELECTED
                    </span>
                  )}
                </button>
              );
            })}
          </div>
        )}
      </div>

      {/* Booking Summary Sidebar */}
      <div className="w-full lg:w-1/3">
        <div className="glass-panel p-6 sm:p-8 sticky top-24 lg:top-28">
          <h3 className="text-xl font-heading font-black text-white uppercase mb-6 border-b border-white/10 pb-4">
            Booking Summary
          </h3>

          {selectedSlots.length > 0 ? (
            <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="space-y-6">
              <div className="space-y-4">
                <div className="flex justify-between items-center text-sm">
                  <span className="text-gray-400 font-medium">Zone</span>
                  <span className="text-white font-bold">
                    {activeTab === "VIP Lounge" ? "VIP Lounge Zone" : `${activeTab} Zone`}
                  </span>
                </div>
                <div className="flex justify-between items-center text-sm">
                  <span className="text-gray-400 font-medium">Station</span>
                  <span className="text-[#00D4FF] font-bold">
                    {activeTab === "VIP Lounge" 
                      ? (selectedStation === "Private Lounge" ? "Private Lounge Zone - PS5 PlayStation" : `${selectedStation} Zone`)
                      : `${activeTab} ${selectedStation}`}
                  </span>
                </div>
                <div className="flex justify-between items-center text-sm">
                  <span className="text-gray-400 font-medium">Date</span>
                  <span className="text-white font-bold">{selectedDate}</span>
                </div>
                <div className="flex flex-col gap-2 text-sm">
                  <span className="text-gray-400 font-medium">Selected Slots</span>
                  <div className="flex flex-wrap gap-2">
                    {selectedSlots.map((s, i) => (
                      <span key={i} className="px-2 py-1 bg-[#00D4FF]/20 text-[#00D4FF] rounded-md text-xs font-bold border border-[#00D4FF]/30">
                        {s.time}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="flex flex-col gap-3 pt-4">
                  <span className="text-gray-400 font-medium flex items-center gap-2"><Users className="w-4 h-4" /> Select Number of Players</span>
                  <div className="flex flex-wrap items-center gap-2 bg-[#111111] p-2 rounded-xl border border-white/10">
                    {Array.from({ length: (activeTab === "VIP Lounge" && (selectedStation === "Celebrations Lounge" || selectedStation === "OTT Lounge")) ? 12 : 4 }, (_, i) => i + 1).map(num => (
                      <button
                        key={num}
                        onClick={() => setPlayers(num)}
                        className={`w-10 h-10 rounded-lg flex items-center justify-center font-bold transition-all ${players === num ? "bg-[#00D4FF] text-[#000000] shadow-[0_0_15px_rgba(0,212,255,0.4)]" : "text-gray-400 hover:text-white hover:bg-white/5 border border-white/5"}`}
                      >
                        {num}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              <div className="space-y-3 pt-4 border-t border-white/10">
                {/* Name Input */}
                <div className="flex flex-col gap-1">
                  <input
                    type="text"
                    placeholder="Your Name"
                    value={customerName}
                    maxLength={50}
                    onChange={(e) => {
                      // allow only letters and spaces
                      const val = e.target.value.replace(/[^a-zA-Z\s.]/g, "");
                      setCustomerName(val);
                      setNameError(validateName(val));
                    }}
                    className={`w-full bg-[#111111] border rounded-xl p-3 text-white focus:outline-none text-sm transition-colors ${nameError ? "border-red-500 focus:border-red-400" : "border-white/10 focus:border-[#00D4FF]"
                      }`}
                  />
                  {nameError && <p className="text-red-400 text-xs font-medium pl-1">{nameError}</p>}
                </div>

                {/* Phone Input */}
                <div className="flex flex-col gap-1">
                  <input
                    type="tel"
                    placeholder="10-digit Mobile Number"
                    value={phoneNumber}
                    maxLength={10}
                    onChange={(e) => {
                      // allow only digits
                      const val = e.target.value.replace(/\D/g, "").slice(0, 10);
                      setPhoneNumber(val);
                      setPhoneError(validatePhone(val));
                    }}
                    className={`w-full bg-[#111111] border rounded-xl p-3 text-white focus:outline-none text-sm transition-colors ${phoneError ? "border-red-500 focus:border-red-400" : "border-white/10 focus:border-[#00D4FF]"
                      }`}
                  />
                  {phoneError && <p className="text-red-400 text-xs font-medium pl-1">{phoneError}</p>}
                </div>
              </div>

              <div className="pt-6 border-t border-white/10">
                {activeTab === "VIP Lounge" && selectedStation === "Celebrations Lounge" && (
                  <div className="mb-6 p-3 rounded-xl bg-[#00D4FF]/10 border border-[#00D4FF]/20 text-[#00D4FF] text-xs leading-relaxed font-medium">
                    <span className="block font-bold mb-1 uppercase tracking-wider text-[10px]">Package Details:</span>
                    <p>Mark every milestone with grandeur: exclusive arena celebrations and a premium cake included.</p>
                  </div>
                )}
                {activeTab === "VIP Lounge" && selectedStation === "OTT Lounge" && (
                  <div className="mb-6 p-3 rounded-xl bg-[#00D4FF]/10 border border-[#00D4FF]/20 text-[#00D4FF] text-xs leading-relaxed font-medium">
                    <span className="block font-bold mb-1 uppercase tracking-wider text-[10px]">Package Details:</span>
                    <p>Exclusive private parties with OTT streaming and gourmet finger-food delights.</p>
                  </div>
                )}
                <div className="flex justify-between items-end mb-6">
                  <span className="text-gray-400 font-medium">Total ({selectedSlots.length} {selectedSlots.length === 1 ? 'Hour' : 'Hours'})</span>
                  <span className="text-4xl font-heading font-black text-[#DC2626]">₹{getPrice(activeTab, players, selectedSlots.length)}</span>
                </div>
                <button
                  onClick={handleContinue}
                  className="w-full py-4 bg-[#DC2626] hover:bg-[#b91c1c] text-white font-heading font-black uppercase tracking-widest rounded-xl transition-all shadow-[0_0_20px_rgba(220,38,38,0.4)] hover:shadow-[0_0_30px_rgba(220,38,38,0.6)] flex justify-center items-center gap-2 active:scale-95 cursor-pointer"
                >
                  Continue to Booking
                </button>
              </div>
            </motion.div>
          ) : (
            <div className="flex flex-col items-center justify-center h-48 text-center opacity-50">
              <Gamepad2 className="w-12 h-12 text-gray-500 mb-4" />
              <p className="text-sm font-medium text-gray-400">Select a time slot to view your summary.</p>
            </div>
          )}
        </div>
      </div>

      {/* Confirmation & Success Dialog Modal */}
      <AnimatePresence>
        {isModalOpen && (
          <div className="fixed inset-0 z-[110] flex items-center justify-center p-4">
            {/* Dark blur backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => { if (!isSubmitting && !isSuccess) setIsModalOpen(false); }}
              className="absolute inset-0 bg-[#000000]/80 backdrop-blur-md cursor-pointer"
            />

            {/* Modal Box */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 15 }}
              transition={{ type: "spring", duration: 0.5 }}
              className="relative bg-[#0d0d0d] border border-white/10 rounded-3xl p-6 sm:p-8 max-w-lg w-full shadow-[0_0_50px_rgba(0,0,0,0.85)] overflow-hidden z-10 flex flex-col gap-6"
            >
              {/* Premium top gradient line */}
              <div className="absolute top-0 inset-x-0 h-1 bg-gradient-to-r from-[#DC2626] via-[#FF4444] to-[#00D4FF] shadow-[0_0_15px_rgba(220,38,38,0.5)]" />

              {!isSuccess ? (
                /* Confirmation Screen */
                <motion.div
                  key="confirm-screen"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.2 }}
                  className="flex flex-col gap-5 w-full"
                >
                  <div className="text-center">
                    <h4 className="text-2xl font-heading font-black text-white uppercase tracking-widest mb-1 flex justify-center items-center gap-2">
                      <Zap className="w-5 h-5 text-[#DC2626] animate-pulse" /> Confirm Your Booking
                    </h4>
                    <p className="text-gray-400 text-xs font-semibold uppercase tracking-wider">Please verify your session details</p>
                  </div>

                  <div className="bg-[#111111]/80 border border-white/5 rounded-2xl p-5 space-y-4 font-sans text-sm">
                    <div className="flex justify-between items-center py-1.5 border-b border-white/5">
                      <span className="text-gray-400 font-semibold uppercase text-xs tracking-wider">Gamer Name</span>
                      <span className="text-white font-bold">{customerName}</span>
                    </div>
                    <div className="flex justify-between items-center py-1.5 border-b border-white/5">
                      <span className="text-gray-400 font-semibold uppercase text-xs tracking-wider">Mobile Number</span>
                      <span className="text-[#00D4FF] font-bold">{phoneNumber}</span>
                    </div>
                    <div className="flex justify-between items-center py-1.5 border-b border-white/5">
                      <span className="text-gray-400 font-semibold uppercase text-xs tracking-wider">Gaming Zone</span>
                      <span className="text-white font-bold">
                        {activeTab === "VIP Lounge" ? "VIP Lounge Zone" : `${activeTab} Zone`}
                      </span>
                    </div>
                    <div className="flex justify-between items-center py-1.5 border-b border-white/5">
                      <span className="text-gray-400 font-semibold uppercase text-xs tracking-wider">Gaming Station</span>
                      <span className="text-[#00D4FF] font-bold">
                        {activeTab === "VIP Lounge" 
                          ? (selectedStation === "Private Lounge" ? "Private Lounge Zone - PS5 PlayStation" : `${selectedStation} Zone`)
                          : `${activeTab} ${selectedStation}`}
                      </span>
                    </div>
                    <div className="flex justify-between items-center py-1.5 border-b border-white/5">
                      <span className="text-gray-400 font-semibold uppercase text-xs tracking-wider">Session Date</span>
                      <span className="text-white font-bold">{selectedDate}</span>
                    </div>
                    <div className="flex justify-between items-start py-1.5 border-b border-white/5 gap-4">
                      <span className="text-gray-400 font-semibold uppercase text-xs tracking-wider flex-shrink-0">Booked Slots</span>
                      <div className="flex flex-wrap gap-1.5 justify-end">
                        {selectedSlots.map((s, i) => (
                          <span key={i} className="px-2 py-0.5 bg-[#00D4FF]/10 text-[#00D4FF] rounded-md text-[10px] font-black border border-[#00D4FF]/20">
                            {s.time}
                          </span>
                        ))}
                      </div>
                    </div>
                    <div className="flex justify-between items-center py-1.5">
                      <span className="text-gray-400 font-semibold uppercase text-xs tracking-wider">No. of Players</span>
                      <span className="text-white font-bold">{players} {players === 1 ? "Gamer" : "Gamers"}</span>
                    </div>
                  </div>

                  <div className="flex justify-between items-center px-4 py-3 bg-red-950/20 border border-red-900/20 rounded-2xl">
                    <span className="text-gray-400 text-xs font-bold uppercase tracking-wider">Total Amount</span>
                    <span className="text-3xl font-heading font-black text-[#DC2626] drop-shadow-[0_0_10px_rgba(220,38,38,0.3)]">
                      ₹{getPrice(activeTab, players, selectedSlots.length)}
                    </span>
                  </div>

                  <p className="text-gray-500 text-[10px] text-center leading-relaxed">
                    * Please arrive at the V1 Gaming Center at least 10 minutes before your slot begins.
                  </p>

                  <div className="flex flex-col sm:flex-row gap-3 mt-2">
                    <button
                      onClick={() => setIsModalOpen(false)}
                      disabled={isSubmitting}
                      className="w-full sm:w-1/3 py-3.5 border border-white/10 hover:border-white/20 text-gray-400 hover:text-white rounded-xl text-xs font-heading font-bold uppercase tracking-widest transition-all cursor-pointer text-center active:scale-95"
                    >
                      Edit
                    </button>
                    <button
                      onClick={handleReservation}
                      disabled={isSubmitting}
                      className="w-full sm:w-2/3 py-3.5 bg-[#DC2626] hover:bg-[#b91c1c] disabled:bg-[#b91c1c]/50 text-white rounded-xl text-xs font-heading font-black uppercase tracking-widest transition-all shadow-[0_0_15px_rgba(220,38,38,0.3)] hover:shadow-[0_0_25px_rgba(220,38,38,0.5)] flex justify-center items-center gap-2 cursor-pointer active:scale-95"
                    >
                      {isSubmitting ? (
                        <><Loader2 className="w-4 h-4 animate-spin" /> Confirming...</>
                      ) : (
                        "Confirm Reservation"
                      )}
                    </button>
                  </div>
                </motion.div>
              ) : (
                /* Success Screen */
                <motion.div
                  key="success-screen"
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ type: "spring", duration: 0.6 }}
                  className="flex flex-col items-center justify-center text-center py-4 w-full"
                >
                  {/* Success Animated Glow & Checkmark */}
                  <div className="w-20 h-20 rounded-full bg-emerald-950/20 border-2 border-emerald-500 flex items-center justify-center mb-6 shadow-[0_0_30px_rgba(16,185,129,0.3)] relative overflow-hidden">
                    <motion.div
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      transition={{ type: "spring", stiffness: 200, damping: 15 }}
                      className="absolute inset-0 bg-emerald-500/10 rounded-full"
                    />
                    <motion.div
                      initial={{ scale: 0, rotate: -45 }}
                      animate={{ scale: 1, rotate: 0 }}
                      transition={{ delay: 0.2, type: "spring", stiffness: 200, damping: 15 }}
                      className="z-10"
                    >
                      <Check className="w-10 h-10 text-emerald-400" strokeWidth={4.5} />
                    </motion.div>
                  </div>

                  {/* Success Texts */}
                  <h4 className="text-3xl font-heading font-black text-white uppercase tracking-wider mb-2">
                    Booking Confirmed!
                  </h4>
                  <p className="text-xl font-heading font-extrabold text-[#00D4FF] uppercase tracking-wide px-2 drop-shadow-[0_0_15px_rgba(0,212,255,0.4)] animate-bounce mt-1">
                    See you at V1 Gaming! 🎮
                  </p>
                  <p className="text-gray-400 text-xs font-bold tracking-wider uppercase mt-1 mb-6">
                    Your gaming station is ready!
                  </p>

                  {/* Receipt Summary block */}
                  <div className="w-full bg-[#111111]/90 border border-white/5 rounded-2xl p-4 mb-6 space-y-2.5 text-left font-sans text-xs">
                    <div className="flex justify-between">
                      <span className="text-gray-500 font-bold uppercase">Gamer</span>
                      <span className="text-white font-bold">{customerName}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-500 font-bold uppercase">Station</span>
                      <span className="text-[#00D4FF] font-black">{activeTab} {selectedStation}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-500 font-bold uppercase">Date</span>
                      <span className="text-white font-bold">{selectedDate}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-500 font-bold uppercase">Slots</span>
                      <span className="text-emerald-400 font-bold text-right max-w-[200px] truncate">
                        {selectedSlots.map(s => s.time.split(" – ")[0]).join(", ")}
                      </span>
                    </div>
                    <div className="flex justify-between border-t border-white/5 pt-2 mt-2">
                      <span className="text-gray-400 font-bold uppercase">Amount Paid</span>
                      <span className="text-[#DC2626] font-black text-sm">₹{getPrice(activeTab, players, selectedSlots.length)}</span>
                    </div>
                  </div>

                  <p className="text-[10px] text-gray-500 max-w-sm mb-6 leading-relaxed">
                    Please take a screenshot of this booking receipt when arriving at the counter.
                  </p>

                  <div className="w-full space-y-2 flex flex-col mt-2">
                    <button
                      onClick={handleCloseSuccessModal}
                      className="w-full py-3.5 bg-emerald-500 hover:bg-emerald-600 text-white rounded-xl text-xs font-heading font-black uppercase tracking-widest transition-all shadow-[0_0_20px_rgba(16,185,129,0.3)] hover:shadow-[0_0_30px_rgba(16,185,129,0.5)] active:scale-95 cursor-pointer text-center"
                    >
                      Awesome, Let&apos;s Play! 🎮
                    </button>
                    <button
                      onClick={handleWhatsAppShare}
                      className="w-full py-2.5 bg-[#25D366]/10 hover:bg-[#25D366]/20 border border-[#25D366]/30 text-[#25D366] rounded-xl text-xs font-heading font-black uppercase tracking-widest transition-all active:scale-95 cursor-pointer text-center flex justify-center items-center gap-2"
                    >
                      Resend to WhatsApp 💬
                    </button>
                  </div>
                </motion.div>
              )}
            </motion.div>
          </div>
        )}
      </AnimatePresence>

    </div>
  );
}
