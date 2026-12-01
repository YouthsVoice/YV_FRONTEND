
"use client";

import { useEffect, useState, type FormEvent } from "react";
import { LockKeyhole, ShieldCheck } from "lucide-react";

const ADMIN_PASSWORD = "24@Yvoice@27";

export default function AdminAuthGate({
  children,
}: {
  children: React.ReactNode;
}) {
  const [authenticated, setAuthenticated] = useState(false);
  const [loading, setLoading] = useState(true);
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    const isLogin = localStorage.getItem("islogin");

    if (isLogin === "yup") {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setAuthenticated(true);
    }

    setLoading(false);
  }, []);

  const handleLogin = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (password === ADMIN_PASSWORD) {
      localStorage.setItem("islogin", "yup");
      setAuthenticated(true);
      setError("");
      setPassword("");
    } else {
      setError("Incorrect password. Please try again.");
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin h-8 w-8 rounded-full border-2 border-gray-300 border-t-black" />
      </div>
    );
  }

  if (authenticated) {
    return <>{children}</>;
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#f8f7f4] px-5">
      <div className="w-full max-w-md rounded-3xl bg-white p-8 shadow-xl border border-[#e8e3dc]">

        <div className="mb-8 flex justify-center">
          <div className="rounded-2xl bg-[#5b4f47] p-4 text-white">
            <LockKeyhole size={28} />
          </div>
        </div>

        <div className="text-center mb-8">
          <h1 className="text-2xl font-bold text-[#292521]">
            Admin Access
          </h1>
          <p className="mt-2 text-sm text-[#827970]">
            Enter your password to access the administration panel.
          </p>
        </div>

        <form onSubmit={handleLogin} className="space-y-5">
          <div>
            <label className="mb-2 block text-sm font-semibold text-[#5b4f47]">
              Access Password
            </label>

            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Enter your password"
              required
              autoFocus
              className="w-full rounded-xl border border-[#ded7cf] bg-[#faf9f7] px-4 py-3 text-[#292521] outline-none transition focus:border-[#5b4f47] focus:ring-2 focus:ring-[#5b4f47]/10"
            />
          </div>

          {error && (
            <p className="text-sm text-red-600">{error}</p>
          )}

          <button
            type="submit"
            className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#5b4f47] py-3.5 font-semibold text-white transition hover:bg-[#463c35]"
          >
            <ShieldCheck size={18} />
            Access Admin Panel
          </button>
        </form>

        <p className="mt-8 text-center text-xs text-[#a39a91]">
          Youth&apos;s Voice · Administration
        </p>
      </div>
    </div>
  );
}
