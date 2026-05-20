"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import {
  Lock,
  User,
  KeyRound,
  ShieldCheck,
  AlertTriangle,
  LogOut,
  ArrowRight,
  UserCheck,
  Terminal,
  Activity,
  Server,
  Eye,
  EyeOff
} from "lucide-react";
import { encryptClient, decryptClient } from "@/lib/crypto";

export default function AdminClient() {
  const router = useRouter();
  
  const [view, setView] = useState<"login" | "change_password">("login");
  const [activeUsername, setActiveUsername] = useState("");

  const [loginUser, setLoginUser] = useState("");
  const [loginPass, setLoginPass] = useState("");
  const [showLoginPass, setShowLoginPass] = useState(false);

  const [currentPassword, setCurrentPassword] = useState("");
  const [showCurrentPass, setShowCurrentPass] = useState(false);
  const [newPassword, setNewPassword] = useState("");
  const [showNewPass, setShowNewPass] = useState(false);
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showConfirmPass, setShowConfirmPass] = useState(false);

  const [isLoading, setIsLoading] = useState(false);
  const [notification, setNotification] = useState<{
    type: "success" | "error" | null;
    message: string;
  }>({ type: null, message: "" });

  const handleLoginSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setNotification({ type: null, message: "" });

    if (!loginUser || !loginPass) {
      setNotification({ type: "error", message: "Please enter both username and password." });
      return;
    }

    setIsLoading(true);

    try {
      const encryptedPayload = await encryptClient({
        username: loginUser,
        password: loginPass,
      });

      const response = await fetch("/api/admin/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ d: encryptedPayload }),
      });

      const envelope = await response.json();
      const data = await decryptClient<{ username?: string; error?: string }>(envelope.d);

      if (response.ok && !data.error) {
        setActiveUsername(data.username || loginUser);
        setLoginUser("");
        setLoginPass("");
        router.push("/admin/user-detail");
      } else {
        setNotification({
          type: "error",
          message: data.error || "Authentication failed. Invalid credentials.",
        });
      }
    } catch (err: unknown) {
      console.error(err);
      setNotification({
        type: "error",
        message: "Network error. Failed to reach verification node.",
      });
    } finally {
      setIsLoading(false);
    }
  };

  const handlePasswordUpdate = async (e: React.FormEvent) => {
    e.preventDefault();
    setNotification({ type: null, message: "" });

    if (!currentPassword) {
      setNotification({ type: "error", message: "Current password is required." });
      return;
    }
    if (newPassword.length < 6) {
      setNotification({ type: "error", message: "New password must be at least 6 characters." });
      return;
    }
    if (newPassword !== confirmPassword) {
      setNotification({ type: "error", message: "Passwords do not match." });
      return;
    }

    setIsLoading(true);

    try {
      const encryptedPayload = await encryptClient({
        username: "V1gamingcafe",
        currentPassword,
        newPassword,
      });

      const response = await fetch("/api/admin/change-password", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ d: encryptedPayload }),
      });

      const envelope = await response.json();
      const data = await decryptClient<{ message?: string; error?: string }>(envelope.d);

      if (response.ok && !data.error) {
        setNotification({
          type: "success",
          message: data.message || "Password updated successfully!",
        });
        setCurrentPassword("");
        setNewPassword("");
        setConfirmPassword("");
        setTimeout(() => {
          setView("login");
          setNotification({ type: null, message: "" });
        }, 2500);
      } else {
        setNotification({
          type: "error",
          message: data.error || "Failed to update password.",
        });
      }
    } catch (err: unknown) {
      console.error(err);
      setNotification({
        type: "error",
        message: "Database integration timeout. Try again later.",
      });
    } finally {
      setIsLoading(false);
    }
  };

  const handleSignOut = () => {
    setActiveUsername("");
    setView("login");
    setNotification({ type: null, message: "" });
  };

  const doesMatch = newPassword && confirmPassword && newPassword === confirmPassword;
  const showMismatch = newPassword && confirmPassword && newPassword !== confirmPassword;

  return (
    <main className="min-h-screen pt-16 md:pt-32 pb-16 md:pb-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto flex items-center justify-center relative overflow-hidden noise-bg select-none">
      <div className="absolute top-[15%] left-[-15%] w-[500px] h-[500px] rounded-full bg-[#DC2626]/5 blur-[170px] pointer-events-none -z-10 transform-gpu" />
      <div className="absolute bottom-[15%] right-[-15%] w-[500px] h-[500px] rounded-full bg-[#39FF14]/5 blur-[170px] pointer-events-none -z-10 transform-gpu" />
      <div className="absolute top-[50%] left-[40%] w-[300px] h-[300px] rounded-full bg-[#00F0FF]/5 blur-[120px] pointer-events-none -z-10 transform-gpu" />

      <div className="w-full max-w-xl relative z-10">
        <AnimatePresence mode="wait">
          
          {view === "login" && (
            <motion.div
              key="login-panel"
              initial={{ opacity: 0, y: 30, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -30, scale: 0.98 }}
              transition={{ duration: 0.4, ease: "easeOut" }}
              className="bg-[#070707]/90 border-2 border-[#DC2626]/30 rounded-2xl sm:rounded-3xl p-5 sm:p-8 shadow-[0_0_50px_rgba(220,38,38,0.12)] backdrop-blur-2xl noise-bg relative overflow-hidden"
            >
              <div className="absolute -top-24 -right-24 w-48 h-48 bg-[#DC2626]/10 rounded-full blur-3xl pointer-events-none" />

              <div className="mb-8 text-center sm:text-left">
                <div className="inline-flex items-center gap-1.5 mb-2.5 px-3 py-1 rounded-md border border-[#DC2626]/30 bg-[#DC2626]/10 text-[#DC2626] text-[10px] font-heading font-black uppercase tracking-widest">
                  <span className="w-2 h-2 rounded-full bg-[#DC2626] animate-ping" />
                  RESTRICTED CONSOLE ACCESS
                </div>
                <h1 className="text-2xl sm:text-4xl font-heading font-black uppercase text-white tracking-tight leading-none mt-2">
                  ADMIN <span className="text-[#DC2626]">ACCESS</span>
                </h1>
                <div className="h-1.5 w-16 bg-[#DC2626] mt-3 rounded-full mx-auto sm:mx-0" />
              </div>

              {notification.type === "error" && (
                <motion.div
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="mb-6 p-4 rounded-xl border bg-red-500/10 border-red-500/30 text-red-400 flex items-start gap-3 transition-all"
                >
                  <AlertTriangle className="w-5 h-5 mt-0.5 flex-shrink-0" />
                  <span className="text-xs font-bold leading-normal uppercase tracking-wide">
                    {notification.message}
                  </span>
                </motion.div>
              )}

              <form onSubmit={handleLoginSubmit} className="space-y-6">
                <div className="space-y-2">
                  <label className="block text-[10px] font-heading font-black text-gray-300 uppercase tracking-widest">
                    ADMIN USERNAME
                  </label>
                  <div className="relative group">
                    <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-gray-500 group-focus-within:text-[#DC2626] transition-colors">
                      <User className="w-4.5 h-4.5" />
                    </div>
                    <input
                      type="text"
                      required
                      placeholder="ENTER ADMIN USERNAME"
                      value={loginUser}
                      onChange={(e) => setLoginUser(e.target.value)}
                      disabled={isLoading}
                      className="w-full pl-11 pr-4 py-3.5 bg-black/60 border border-white/15 focus:border-[#DC2626] rounded-xl text-white font-mono text-sm placeholder-gray-600 outline-none transition-all focus:shadow-[0_0_15px_rgba(220,38,38,0.1)]"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <div className="flex justify-between items-baseline">
                    <label className="block text-[10px] font-heading font-black text-gray-300 uppercase tracking-widest">
                      SECURE ACCESS KEY
                    </label>
                    <button
                      type="button"
                      onClick={() => {
                        setNotification({ type: null, message: "" });
                        setView("change_password");
                      }}
                      className="text-[9px] font-heading font-black text-gray-500 hover:text-[#DC2626] hover:underline transition-colors uppercase tracking-widest cursor-pointer outline-none"
                    >
                      Forgot Password?
                    </button>
                  </div>
                  <div className="relative group">
                    <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-gray-500 group-focus-within:text-[#DC2626] transition-colors">
                      <Lock className="w-4.5 h-4.5" />
                    </div>
                    <input
                      type={showLoginPass ? "text" : "password"}
                      required
                      placeholder="ENTER SECRET KEY"
                      value={loginPass}
                      onChange={(e) => setLoginPass(e.target.value)}
                      disabled={isLoading}
                      className="w-full pl-11 pr-11 py-3.5 bg-black/60 border border-white/15 focus:border-[#DC2626] rounded-xl text-white font-mono text-sm placeholder-gray-600 outline-none transition-all focus:shadow-[0_0_15px_rgba(220,38,38,0.1)]"
                    />
                    <button
                      type="button"
                      onClick={() => setShowLoginPass(!showLoginPass)}
                      className="absolute inset-y-0 right-0 pr-3.5 flex items-center text-gray-500 hover:text-[#DC2626] transition-colors outline-none cursor-pointer"
                    >
                      {showLoginPass ? <EyeOff className="w-4.5 h-4.5" /> : <Eye className="w-4.5 h-4.5" />}
                    </button>
                  </div>
                </div>

                <button
                  type="submit"
                  disabled={isLoading}
                  className="w-full py-4 mt-4 rounded-xl border-2 border-[#DC2626] text-[#DC2626] bg-transparent font-heading font-black text-sm uppercase tracking-widest text-center transition-all duration-300 hover:bg-[#DC2626] hover:text-white hover:shadow-[0_0_30px_#DC2626] active:scale-[0.98] disabled:opacity-50 flex items-center justify-center gap-2 cursor-pointer"
                >
                  {isLoading ? (
                    <span className="flex items-center gap-2">
                      <span className="w-4 h-4 rounded-full border-2 border-[#DC2626] border-t-transparent animate-spin" /> ESTABLISHING PATHWAY...
                    </span>
                  ) : (
                    <>
                      INITIALIZE SESSION <ArrowRight className="w-4 h-4" />
                    </>
                  )}
                </button>
              </form>

              <div className="mt-8 pt-6 border-t border-white/5 text-center">
                <span className="text-[9px] font-mono text-gray-500 tracking-wider uppercase">
                  Secured via SHA-256 Cloud Authentication
                </span>
              </div>
            </motion.div>
          )}

          {view === "change_password" && (
            <motion.div
              key="change-password-panel"
              initial={{ opacity: 0, y: 30, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -30, scale: 0.98 }}
              transition={{ duration: 0.4, ease: "easeOut" }}
              className="bg-[#070707]/90 border-2 border-[#39FF14]/30 rounded-2xl sm:rounded-3xl p-5 sm:p-8 shadow-[0_0_50px_rgba(57,255,20,0.12)] backdrop-blur-2xl noise-bg relative overflow-hidden"
            >
              <div className="absolute -bottom-24 -left-24 w-48 h-48 bg-[#39FF14]/10 rounded-full blur-3xl pointer-events-none" />

              <div className="mb-8">
                <div className="inline-flex items-center gap-1.5 mb-2.5 text-[9px] font-heading font-black tracking-widest text-[#39FF14] uppercase">
                  <KeyRound className="w-3.5 h-3.5" /> SECURE OVERRIDE
                </div>
                <h2 className="text-2xl sm:text-3xl font-heading font-black uppercase text-white tracking-tight leading-none">
                  SECURITY <span className="text-[#39FF14]">SETTINGS</span>
                </h2>
                <div className="h-1.5 w-16 bg-[#39FF14] mt-3 rounded-full" />
              </div>

              <AnimatePresence mode="wait">
                {notification.type && (
                  <motion.div
                    initial={{ opacity: 0, height: 0, y: -10 }}
                    animate={{ opacity: 1, height: "auto", y: 0 }}
                    exit={{ opacity: 0, height: 0, y: -10 }}
                    className={`mb-6 p-4 rounded-xl border flex items-start gap-3 transition-all ${
                      notification.type === "success"
                        ? "bg-[#39FF14]/10 border-[#39FF14]/30 text-[#39FF14]"
                        : "bg-red-500/10 border-red-500/30 text-red-400"
                    }`}
                  >
                    {notification.type === "success" ? (
                      <span className="w-5 h-5 flex-shrink-0 rounded-full border-2 border-[#39FF14] border-t-transparent animate-spin mt-0.5" />
                    ) : (
                      <AlertTriangle className="w-5 h-5 mt-0.5 flex-shrink-0" />
                    )}
                    <span className="text-xs font-bold leading-normal uppercase tracking-wide">
                      {notification.message}
                    </span>
                  </motion.div>
                )}
              </AnimatePresence>

              <form onSubmit={handlePasswordUpdate} className="space-y-5">
                <div className="space-y-1.5">
                  <label className="block text-[10px] font-heading font-black text-gray-400 uppercase tracking-widest">
                    TARGET PROFILE
                  </label>
                  <div className="relative rounded-xl border border-white/5 bg-white/5 px-4 py-3 flex items-center gap-3">
                    <span className="w-2 h-2 rounded-full bg-[#39FF14] animate-pulse" />
                    <span className="text-sm font-mono text-gray-300 font-bold uppercase tracking-wider">
                      V1gamingcafe
                    </span>
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label className="block text-[10px] font-heading font-black text-gray-300 uppercase tracking-widest flex justify-between">
                    <span>CURRENT PASSWORD</span>
                    <span className="text-gray-500">* REQUIRED</span>
                  </label>
                  <div className="relative group">
                    <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-gray-500 group-focus-within:text-[#39FF14] transition-colors">
                      <Lock className="w-4.5 h-4.5" />
                    </div>
                    <input
                      type={showCurrentPass ? "text" : "password"}
                      required
                      placeholder="ENTER CURRENT KEY"
                      value={currentPassword}
                      onChange={(e) => setCurrentPassword(e.target.value)}
                      disabled={isLoading}
                      className="w-full pl-11 pr-11 py-3.5 bg-black/60 border border-white/15 focus:border-[#39FF14] rounded-xl text-white font-mono text-sm placeholder-gray-600 outline-none transition-all focus:shadow-[0_0_15px_rgba(57,255,20,0.1)]"
                    />
                    <button
                      type="button"
                      onClick={() => setShowCurrentPass(!showCurrentPass)}
                      className="absolute inset-y-0 right-0 pr-3.5 flex items-center text-gray-500 hover:text-[#39FF14] transition-colors outline-none cursor-pointer"
                    >
                      {showCurrentPass ? <EyeOff className="w-4.5 h-4.5" /> : <Eye className="w-4.5 h-4.5" />}
                    </button>
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label className="block text-[10px] font-heading font-black text-gray-300 uppercase tracking-widest">
                    NEW PASSWORD
                  </label>
                  <div className="relative group">
                    <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-gray-500 group-focus-within:text-[#39FF14] transition-colors">
                      <Lock className="w-4.5 h-4.5" />
                    </div>
                    <input
                      type={showNewPass ? "text" : "password"}
                      required
                      placeholder="MINIMUM 6 CHARACTERS"
                      value={newPassword}
                      onChange={(e) => setNewPassword(e.target.value)}
                      disabled={isLoading}
                      className="w-full pl-11 pr-11 py-3.5 bg-black/60 border border-white/15 focus:border-[#39FF14] rounded-xl text-white font-mono text-sm placeholder-gray-600 outline-none transition-all focus:shadow-[0_0_15px_rgba(57,255,20,0.1)]"
                    />
                    <button
                      type="button"
                      onClick={() => setShowNewPass(!showNewPass)}
                      className="absolute inset-y-0 right-0 pr-3.5 flex items-center text-gray-500 hover:text-[#39FF14] transition-colors outline-none cursor-pointer"
                    >
                      {showNewPass ? <EyeOff className="w-4.5 h-4.5" /> : <Eye className="w-4.5 h-4.5" />}
                    </button>
                  </div>
                </div>

                <div className="space-y-1.5">
                  <div className="flex justify-between items-baseline">
                    <label className="block text-[10px] font-heading font-black text-gray-300 uppercase tracking-widest">
                      CONFIRM NEW PASSWORD
                    </label>
                    {doesMatch && (
                      <span className="text-[8px] font-heading font-black text-[#39FF14] uppercase tracking-wider flex items-center gap-1">
                        ✓ KEYS MATCH
                      </span>
                    )}
                    {showMismatch && (
                      <span className="text-[8px] font-heading font-black text-red-500 uppercase tracking-wider flex items-center gap-1">
                        ⚠ NOT MATCHING
                      </span>
                    )}
                  </div>
                  <div className="relative group">
                    <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-gray-500 group-focus-within:text-[#39FF14] transition-colors">
                      <Lock className="w-4.5 h-4.5" />
                    </div>
                    <input
                      type={showConfirmPass ? "text" : "password"}
                      required
                      placeholder="RE-ENTER NEW KEY"
                      value={confirmPassword}
                      onChange={(e) => setConfirmPassword(e.target.value)}
                      disabled={isLoading}
                      className={`w-full pl-11 pr-11 py-3.5 bg-black/60 border rounded-xl text-white font-mono text-sm placeholder-gray-600 outline-none transition-all ${
                        doesMatch
                          ? "border-[#39FF14]/80 focus:border-[#39FF14] focus:shadow-[0_0_15px_rgba(57,255,20,0.15)]"
                          : showMismatch
                          ? "border-red-500/80 focus:border-red-500 focus:shadow-[0_0_15px_rgba(239,68,68,0.15)]"
                          : "border-white/15 focus:border-[#39FF14] focus:shadow-[0_0_15px_rgba(57,255,20,0.1)]"
                      }`}
                    />
                    <button
                      type="button"
                      onClick={() => setShowConfirmPass(!showConfirmPass)}
                      className="absolute inset-y-0 right-0 pr-3.5 flex items-center text-gray-500 hover:text-[#39FF14] transition-colors outline-none cursor-pointer"
                    >
                      {showConfirmPass ? <EyeOff className="w-4.5 h-4.5" /> : <Eye className="w-4.5 h-4.5" />}
                    </button>
                  </div>
                </div>

                <button
                  type="submit"
                  disabled={isLoading}
                  className="w-full mt-4 py-4 rounded-xl border-2 border-[#39FF14] text-[#39FF14] bg-transparent font-heading font-black text-sm uppercase tracking-widest text-center transition-all duration-300 hover:bg-[#39FF14] hover:text-black hover:shadow-[0_0_30px_#39FF14] active:scale-[0.98] disabled:opacity-50 flex items-center justify-center gap-2 cursor-pointer"
                >
                  {isLoading ? (
                    <span className="flex items-center gap-2">
                      <span className="w-4 h-4 rounded-full border-2 border-[#39FF14] border-t-transparent animate-spin" /> OVERWRITING CREDS...
                    </span>
                  ) : (
                    "UPDATE PASSWORD"
                  )}
                </button>
              </form>

              <div className="mt-8 text-center pt-4 border-t border-white/5">
                <button
                  type="button"
                  onClick={() => {
                    setNotification({ type: null, message: "" });
                    setView("login");
                  }}
                  className="text-[10px] font-heading font-black text-gray-500 hover:text-[#39FF14] transition-colors uppercase tracking-widest cursor-pointer outline-none"
                >
                  ← BACK TO LOGIN GATEWAY
                </button>
              </div>
            </motion.div>
          )}

        </AnimatePresence>
      </div>
    </main>
  );
}
