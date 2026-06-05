'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { 
  Users, 
  Database, 
  Search, 
  LogOut, 
  Loader2, 
  ShieldCheck, 
  Smartphone,
  Cpu,
  FileSpreadsheet
} from 'lucide-react';
import { encryptClient, decryptClient } from "@/lib/crypto";
import * as XLSX from 'xlsx';
import Script from 'next/script';

export default function UserDetailPage() {
  const router = useRouter();
  const [userData, setUserData] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [debouncedSearch, setDebouncedSearch] = useState("");
  const [selectedDate, setSelectedDate] = useState(() => {
    const d = new Date();
    const year = d.getFullYear();
    const month = String(d.getMonth() + 1).padStart(2, '0');
    const day = String(d.getDate()).padStart(2, '0');
    return `${year}-${month}-${day}`;
  });
  const [filterType, setFilterType] = useState<'date' | 'month'>('date');
  const [isAuthorized, setIsAuthorized] = useState(false);

  useEffect(() => {
    const handler = setTimeout(() => {
      setDebouncedSearch(searchQuery);
    }, 300);
    return () => clearTimeout(handler);
  }, [searchQuery]);

  useEffect(() => {
    async function getUserDetails() {
      setRefreshing(true);
      try {
        const encryptedPayload = await encryptClient({
          search: debouncedSearch.trim(),
          date: selectedDate,
        });

        const response = await fetch('/api/admin/user-details', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({ d: encryptedPayload }),
        });

        if (response.status === 401) {
          setIsAuthorized(false);
          router.push("/admin");
          return;
        }

        const envelope = await response.json();
        const data = await decryptClient<any[]>(envelope.d);
        if (response.ok) {
          setIsAuthorized(true);
          setUserData(data);
        }
      } catch (error) {
        console.error("Error fetching telemetry:", error);
      } finally {
        setRefreshing(false);
        setLoading(false);
      }
    }
    
    getUserDetails();
  }, [debouncedSearch, selectedDate, router]);

  const formatBookingDate = (dateStr: string) => {
    if (!dateStr) return 'N/A';
    try {
      const d = new Date(dateStr);
      if (isNaN(d.getTime())) return dateStr;
      return d.toLocaleDateString('en-GB', {
        day: '2-digit',
        month: 'short',
        year: 'numeric'
      });
    } catch (e) {
      return dateStr;
    }
  };

  const filteredData = userData;

  const handleSignOut = async () => {
    await fetch("/api/admin/logout", { method: "POST" }).catch(() => {});
    router.push('/admin');
  };

  const handleExportToExcel = () => {
    if (!userData || userData.length === 0) {
      alert("No reservation records found to export!");
      return;
    }

    // Map user data to clean JSON objects with explicit column names
    const worksheetData = userData.map((user: any) => {
      const stationVal = user.station_name || `${user.console_id || 'PS5'} ${user.station_id || 'Station 1'}`;
      return {
        "Reservation ID": `#${user.id}`,
        "Customer Name": user.customer_name || '',
        "Phone Number": user.phone_number || '',
        "Zone Type": user.zone_type || '',
        "Station / Console Name": stationVal,
        "Booking Date": formatBookingDate(user.booking_date),
        "Time Slot": user.time_slot || ''
      };
    });

    // Create a new worksheet from our data
    const worksheet = XLSX.utils.json_to_sheet(worksheetData);

    // Set column widths so the sheet looks extremely beautiful and readable
    const colWidths = [
      { wch: 15 }, // Reservation ID
      { wch: 25 }, // Customer Name
      { wch: 18 }, // Phone Number
      { wch: 15 }, // Zone Type
      { wch: 25 }, // Station / Console Name
      { wch: 15 }, // Booking Date
      { wch: 22 }  // Time Slot
    ];
    worksheet['!cols'] = colWidths;

    // Create a new workbook and append the worksheet
    const workbook = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(workbook, worksheet, "Reservations");

    // Generate Excel file and trigger the download
    const dateStr = selectedDate ? `_${selectedDate}` : "_all";
    const filename = `V1_Reservations_Report${dateStr}.xlsx`;
    
    XLSX.writeFile(workbook, filename);
  };

  if (loading || !isAuthorized) {
    return (
      <div className="flex h-screen flex-col items-center justify-center bg-black noise-bg">
        <Script
          src="https://unpkg.com/@lottiefiles/lottie-player@latest/dist/lottie-player.js"
          strategy="lazyOnload"
        />
        <div className="flex flex-col items-center justify-center">
          <lottie-player
            src="/lottie/gaming.json"
            background="transparent"
            speed="1.2"
            style={{ width: '220px', height: '220px' }}
            loop
            autoplay
          ></lottie-player>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-zinc-950 pt-20 sm:pt-24 md:pt-32 pb-16 md:pb-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto noise-bg relative overflow-hidden select-none">
      <div className="absolute top-[10%] left-[-10%] w-[450px] h-[450px] rounded-full bg-[#39FF14]/5 blur-[150px] pointer-events-none -z-10 transform-gpu" />
      <div className="absolute bottom-[10%] right-[-10%] w-[450px] h-[450px] rounded-full bg-[#00F0FF]/5 blur-[150px] pointer-events-none -z-10 transform-gpu" />

      <div className="flex flex-col xl:flex-row xl:items-center justify-between gap-6 mb-8">
        <div>
          <div className="inline-flex items-center gap-1.5 mb-2.5 px-3 py-1 rounded-md border border-[#39FF14]/30 bg-[#39FF14]/10 text-[#39FF14] text-[10px] font-heading font-black uppercase tracking-widest min-h-[22px]">
            {refreshing ? (
              <Loader2 className="w-3.5 h-3.5 animate-spin" />
            ) : (
              <ShieldCheck className="w-3.5 h-3.5" />
            )}
            {refreshing ? "syncing tidb telemetry..." : "Live cloud node connected"}
          </div>
          <h1 className="text-2xl sm:text-3xl md:text-4xl font-heading font-black text-white tracking-tight uppercase leading-none mt-2">
            V1 USER <span className="text-[#39FF14]">RESERVATION DETAILS</span>
          </h1>
          <p className="text-zinc-400 text-xs mt-3 flex items-center gap-1.5 font-medium">
            <Database className="w-3.5 h-3.5 text-[#39FF14]" /> Live cloud records fetched directly from TiDB Cloud Serverless nodes
          </p>
        </div>

        <div className="flex flex-col sm:flex-row flex-wrap items-center gap-3 w-full xl:w-auto">
          <div className="relative group w-full sm:w-auto sm:flex-1 md:flex-none">
            <Search className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-zinc-500 group-focus-within:text-[#39FF14] w-4.5 h-4.5 transition-colors my-auto" />
            <input
              type="text"
              placeholder="SEARCH BOOKINGS..."
              value={searchQuery || ""}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10 pr-4 py-3 bg-[#0c0c0c]/80 border border-white/10 focus:border-[#39FF14] rounded-xl text-white font-mono text-xs placeholder-zinc-600 outline-none transition-all focus:shadow-[0_0_15px_rgba(57,255,20,0.08)] w-full sm:w-64"
            />
          </div>

          <div className="flex items-center bg-[#0c0c0c]/80 border border-white/10 rounded-xl p-1 select-none w-full sm:w-auto">
            <button
              onClick={() => {
                setFilterType('date');
                const d = new Date();
                const year = d.getFullYear();
                const month = String(d.getMonth() + 1).padStart(2, '0');
                const day = String(d.getDate()).padStart(2, '0');
                setSelectedDate(`${year}-${month}-${day}`);
              }}
              className={`px-3 py-1.5 rounded-lg text-[9px] font-heading font-black tracking-wider uppercase transition-all cursor-pointer ${filterType === 'date' ? 'bg-[#39FF14] text-black font-black shadow-[0_0_10px_rgba(57,255,20,0.4)]' : 'text-zinc-400 hover:text-white'}`}
            >
              DAY
            </button>
            <button
              onClick={() => {
                setFilterType('month');
                const d = new Date();
                const year = d.getFullYear();
                const month = String(d.getMonth() + 1).padStart(2, '0');
                setSelectedDate(`${year}-${month}`);
              }}
              className={`px-3 py-1.5 rounded-lg text-[9px] font-heading font-black tracking-wider uppercase transition-all cursor-pointer ${filterType === 'month' ? 'bg-[#39FF14] text-black font-black shadow-[0_0_10px_rgba(57,255,20,0.4)]' : 'text-zinc-400 hover:text-white'}`}
            >
              MONTH
            </button>
          </div>

          <div className="relative flex items-center gap-2 select-none w-full sm:w-auto flex-1 sm:flex-none">
            {filterType === 'date' ? (
              <input
                type="date"
                value={selectedDate || ""}
                onChange={(e) => setSelectedDate(e.target.value)}
                className="px-4 py-3 bg-[#0c0c0c]/80 border border-white/10 focus:border-[#39FF14] rounded-xl text-white font-mono text-xs outline-none transition-all focus:shadow-[0_0_15px_rgba(57,255,20,0.08)] cursor-pointer [color-scheme:dark] flex-1 sm:flex-none sm:w-48"
              />
            ) : (
              <input
                type="month"
                value={selectedDate || ""}
                onChange={(e) => setSelectedDate(e.target.value)}
                className="px-4 py-3 bg-[#0c0c0c]/80 border border-white/10 focus:border-[#39FF14] rounded-xl text-white font-mono text-xs outline-none transition-all focus:shadow-[0_0_15px_rgba(57,255,20,0.08)] cursor-pointer [color-scheme:dark] flex-1 sm:flex-none sm:w-48"
              />
            )}
            {selectedDate && (
              <button
                onClick={() => setSelectedDate("")}
                className="px-3.5 py-3 rounded-xl bg-[#39FF14]/15 border border-[#39FF14]/30 text-[#39FF14] hover:bg-[#39FF14] hover:text-black transition-all cursor-pointer text-[10px] font-heading font-black tracking-wider uppercase whitespace-nowrap"
                title="Reset Filter"
              >
                ✕ RESET
              </button>
            )}
          </div>

          <button
            onClick={handleExportToExcel}
            disabled={!userData || userData.length === 0}
            className="px-5 py-3 rounded-xl bg-[#39FF14]/15 border border-[#39FF14]/30 text-[#39FF14] hover:bg-[#39FF14] hover:text-black transition-all cursor-pointer flex items-center justify-center gap-2 text-[10px] font-heading font-black tracking-widest uppercase outline-none w-full sm:w-auto disabled:opacity-40 disabled:cursor-not-allowed disabled:border-white/10 disabled:text-zinc-600 disabled:hover:bg-transparent disabled:hover:text-zinc-600"
            title={!userData || userData.length === 0 ? "No active reservation records to export" : "Download Excel Report"}
          >
            <FileSpreadsheet className="w-4 h-4" /> EXPORT EXCEL
          </button>

          <button
            onClick={handleSignOut}
            className="px-5 py-3 rounded-xl bg-white/5 border border-white/10 text-zinc-400 hover:text-red-500 hover:border-red-500/30 transition-all cursor-pointer flex items-center justify-center gap-2 text-[10px] font-heading font-black tracking-widest uppercase outline-none w-full sm:w-auto"
          >
            <LogOut className="w-4 h-4" /> CLOSE CONSOLE
          </button>
        </div>
      </div>

      <div className="bg-[#070707]/90 border border-white/10 rounded-2xl overflow-hidden shadow-[0_0_50px_rgba(57,255,20,0.08)] backdrop-blur-2xl noise-bg">
        <div className="hidden md:block overflow-x-auto custom-scrollbar">
          <table className="w-full text-left border-collapse min-w-[1100px]">
            <thead>
              <tr className="bg-white/10 border-b border-white/20 text-zinc-100 uppercase text-[11px] font-heading font-black tracking-widest">
                <th className="py-5 px-6">ID</th>
                <th className="py-5 px-6 text-zinc-50">Customer Name</th>
                <th className="py-5 px-6 text-zinc-50">Phone Number</th>
                <th className="py-5 px-6 text-zinc-50">Zone Type</th>
                <th className="py-5 px-6 text-zinc-50">Station</th>
                <th className="py-5 px-6 text-zinc-50">Date & Time Slot</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/10 text-sm font-semibold text-zinc-200">
              {filteredData.length === 0 ? (
                <tr>
                  <td colSpan={6} className="text-center py-16 text-zinc-400">
                    <div className="flex flex-col items-center justify-center gap-2">
                      <Users className="w-8 h-8 text-zinc-500" />
                      <span className="text-xs uppercase font-heading font-black tracking-wider">No active reservation records found.</span>
                    </div>
                  </td>
                </tr>
              ) : (
                filteredData.map((user: any) => (
                  <tr key={user.id} className="hover:bg-white/[0.04] transition-colors group">
                    <td className="py-5 px-6 font-mono text-[#39FF14] text-sm font-extrabold">
                      #{user.id}
                    </td>
                    <td className="py-5 px-6">
                      <div className="font-extrabold text-white text-base uppercase tracking-wide group-hover:text-[#39FF14] transition-colors">
                        {user.customer_name}
                      </div>
                    </td>
                    <td className="py-5 px-6 text-sm text-zinc-100 font-mono font-bold">
                      <div className="flex items-center gap-2">
                        <Smartphone className="w-4 h-4 text-[#39FF14]" /> {user.phone_number}
                      </div>
                    </td>
                    <td className="py-5 px-6">
                      <span className="bg-white/[0.08] text-white px-3 py-1.5 rounded-lg border border-white/20 text-xs font-heading font-black uppercase tracking-wider group-hover:border-[#39FF14]/40 group-hover:text-[#39FF14] group-hover:bg-[#39FF14]/10 transition-all whitespace-nowrap inline-block">
                        {user.zone_type}
                      </span>
                    </td>
                    <td className="py-5 px-6">
                      <span className="bg-[#00D4FF]/15 text-[#00F0FF] px-3 py-1.5 rounded-lg border border-[#00D4FF]/40 text-xs font-mono font-black tracking-wider shadow-[0_0_10px_rgba(0,212,255,0.05)] whitespace-nowrap inline-block">
                        {user.station_name || `${user.console_id || 'PS5'} ${user.station_id || 'Station 1'}`}
                      </span>
                    </td>
                    <td className="py-5 px-6 text-zinc-100 text-xs">
                      <div className="flex items-center gap-1 whitespace-nowrap">
                        <span className="font-mono font-bold bg-white/10 px-2.5 py-1.5 rounded border border-white/20 text-white shadow-sm">
                          {formatBookingDate(user.booking_date)}
                        </span>
                        <span className="mx-2 text-zinc-500 font-extrabold">|</span>
                        <span className="text-[#39FF14] font-black font-mono bg-[#39FF14]/15 px-3 py-1.5 rounded border border-[#39FF14]/30 shadow-[0_0_12px_rgba(57,255,20,0.1)] uppercase">
                          {user.time_slot}
                        </span>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>

        <div className="md:hidden divide-y divide-white/10">
          {filteredData.length === 0 ? (
            <div className="text-center py-16 text-zinc-400">
              <div className="flex flex-col items-center justify-center gap-2">
                <Users className="w-8 h-8 text-zinc-500" />
                <span className="text-xs uppercase font-heading font-black tracking-wider">No active reservation records found.</span>
              </div>
            </div>
          ) : (
            filteredData.map((user: any) => (
              <div key={user.id} className="p-5 hover:bg-white/[0.02] transition-colors flex flex-col gap-4">
                <div className="flex items-center justify-between">
                  <span className="font-mono text-[#39FF14] text-xs font-extrabold bg-[#39FF14]/10 border border-[#39FF14]/30 px-2 py-0.5 rounded">
                    #{user.id}
                  </span>
                  <span className="bg-[#00D4FF]/15 text-[#00F0FF] px-2.5 py-1 rounded-md border border-[#00D4FF]/40 text-[10px] font-mono font-black tracking-wider uppercase">
                    {user.station_name || `${user.console_id || 'PS5'} ${user.station_id || 'Station 1'}`}
                  </span>
                </div>

                <div>
                  <h3 className="font-extrabold text-white text-lg uppercase tracking-wide">
                    {user.customer_name}
                  </h3>
                  <p className="text-xs text-zinc-300 font-mono font-bold flex items-center gap-1.5 mt-1.5">
                    <Smartphone className="w-3.5 h-3.5 text-[#39FF14]" /> {user.phone_number}
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  <span className="bg-white/[0.08] text-white px-2.5 py-1 rounded border border-white/20 text-[10px] font-heading font-black uppercase tracking-wider">
                    {user.zone_type}
                  </span>
                </div>

                <div className="flex items-center justify-between bg-white/[0.02] border border-white/5 rounded-xl p-3">
                  <div className="flex flex-col gap-0.5">
                    <span className="text-[8px] text-zinc-500 font-heading font-black uppercase tracking-wider">BOOKING DATE</span>
                    <span className="font-mono font-bold text-white text-xs">
                      {formatBookingDate(user.booking_date)}
                    </span>
                  </div>
                  <div className="flex flex-col items-end gap-0.5">
                    <span className="text-[8px] text-zinc-500 font-heading font-black uppercase tracking-wider">TIME SLOT</span>
                    <span className="text-[#39FF14] font-black font-mono text-[10px] uppercase bg-[#39FF14]/15 px-2 py-0.5 rounded border border-[#39FF14]/20">
                      {user.time_slot}
                    </span>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
      
      <div className="mt-6 flex items-center justify-between text-[9px] font-mono text-zinc-500 uppercase tracking-widest">
        <span className="flex items-center gap-1.5">
          <Cpu className="w-3.5 h-3.5 text-[#39FF14]" /> System diagnostics: nominal
        </span>
        <span>Secure connection active</span>
      </div>
    </div>
  );
}
