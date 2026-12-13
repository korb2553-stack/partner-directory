"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";

export default function Login() {
  const [pass, setPass] = useState("");
  const router = useRouter();

  const login = () => {
    document.cookie = `admin_token=${pass}; path=/; max-age=86400`;
    if (pass === "Russia.comkingstar") router.push("/admin/dashboard");
    else alert("รหัสผิด!");
  };

  return (
    <main className="min-h-screen bg-[#0a0000] flex items-center justify-center text-white">
      <div className="bg-[#120000] p-8 rounded-xl border border-red-900/50 shadow-[0_0_30px_rgba(220,38,38,0.2)] w-full max-w-sm">
        <h1 className="text-2xl font-bold mb-6 text-center text-red-500">Admin Panel</h1>
        <input type="password" placeholder="รหัสผ่านแอดมิน"
          className="w-full bg-[#1a0000] border border-red-900/50 rounded-lg p-3 mb-4 outline-none focus:border-red-500"
          onChange={(e) => setPass(e.target.value)} />
        <button onClick={login} className="w-full bg-red-700 hover:bg-red-600 font-bold py-3 rounded-lg transition">
          เข้าสู่ระบบ
        </button>
      </div>
    </main>
  );
}
