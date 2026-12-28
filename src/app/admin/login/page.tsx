"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { Lock } from "lucide-react";

export default function AdminLoginPage() {
  const router = useRouter();
  const [username, setUsername] = useState("admin");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      const res = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username, password }),
      });
      if (!res.ok) {
        setError("Invalid username or password.");
        setLoading(false);
        return;
      }
      router.push("/admin");
      router.refresh();
    } catch {
      setError("Network error.");
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#092D24] px-4">
      <div className="w-full max-w-md border border-[#E9A900]/40 bg-[#FFFDF8] p-8 shadow-2xl">
        <div className="text-center mb-8">
          <div className="mx-auto flex h-12 w-12 items-center justify-center border border-[#E9A900] bg-[#064B32] text-[#F5B82E]">
            <Lock className="h-5 w-5" />
          </div>
          <h1 className="font-display text-3xl font-bold text-[#242820] mt-4">
            KD Young Admin CMS
          </h1>
          <p className="text-xs uppercase tracking-[0.2em] text-[#064B32] mt-1">
            Owner &amp; Kitchen Management Portal
          </p>
        </div>

        <form onSubmit={handleLogin} className="space-y-4">
          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-[#242820] mb-1.5">
              Username
            </label>
            <input
              type="text"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              className="w-full border border-[#064B32]/25 bg-white px-3.5 py-2.5 text-sm focus:border-[#064B32] focus:outline-none"
              required
            />
          </div>
          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-[#242820] mb-1.5">
              Password
            </label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Enter admin password"
              className="w-full border border-[#064B32]/25 bg-white px-3.5 py-2.5 text-sm focus:border-[#064B32] focus:outline-none"
              required
            />
          </div>

          {error && (
            <p className="text-xs font-medium text-red-700 bg-red-50 border border-red-200 px-3 py-2">
              {error}
            </p>
          )}

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-[#064B32] py-3 text-xs font-bold uppercase tracking-widest text-[#FFFDF8] hover:bg-[#092D24] transition disabled:opacity-60"
          >
            {loading ? "Signing In..." : "Sign In to Dashboard"}
          </button>
        </form>

        <div className="mt-6 border-t border-[#064B32]/15 pt-4 text-center space-y-2">
          <p className="text-[11px] text-[#242820]/65">
            Default demo login: <code className="font-semibold">admin</code> /{" "}
            <code className="font-semibold">kdyoung@2026</code>
          </p>
          <Link
            href="/"
            className="inline-block text-xs font-semibold text-[#064B32] hover:underline"
          >
            ← Back to Public Website
          </Link>
        </div>
      </div>
    </div>
  );
}
