"use client";
import { useState, useEffect } from "react";

export default function Dashboard() {
  const [servers, setServers] = useState<any[]>([]);
  const [musicUrl, setMusicUrl] = useState("");
  const [invite, setInvite] = useState("");

  const fetchData = () => {
    fetch("/api/data").then(res => res.json()).then(data => {
      setServers(data.servers || []);
      setMusicUrl(data.bgMusicUrl || "");
    });
  };
  useEffect(() => { fetchData(); }, []);

  const handleAction = async (action: string, payload: any) => {
    await fetch("/api/data", {
      method: "POST",
      body: JSON.stringify({ action, ...payload }),
    });
    fetchData();
  };

  return (
    <main className="min-h-screen bg-[#0a0000] text-white p-6">
      <div className="max-w-3xl mx-auto space-y-8">
        <div className="bg-[#120000] p-6 rounded-xl border border-red-900/30">
          <h2 className="text-xl font-bold mb-4 text-red-500">🎵 เพลงพื้นหลัง (BGM)</h2>
          <div className="flex gap-3">
            <input className="flex-1 bg-[#1a0000] border border-red-900/50 rounded-lg px-4 py-3 outline-none focus:border-red-500"
              placeholder="วางลิงก์ .mp3" value={musicUrl} onChange={(e) => setMusicUrl(e.target.value)} />
            <button onClick={() => handleAction("SET_MUSIC", { url: musicUrl })} className="bg-red-700 px-6 py-3 rounded-lg font-bold hover:bg-red-600">
              บันทึก
            </button>
          </div>
        </div>

        <div className="bg-[#120000] p-6 rounded-xl border border-red-900/30">
          <h2 className="text-xl font-bold mb-4 text-red-500">🛡️ จัดการเซิร์ฟเวอร์</h2>
          <div className="flex gap-3 mb-6">
            <input className="flex-1 bg-[#1a0000] border border-red-900/50 rounded-lg px-4 py-3 outline-none focus:border-red-500"
              placeholder="วางลิงก์เชิญ Discord" value={invite} onChange={(e) => setInvite(e.target.value)} />
            <button onClick={() => { handleAction("ADD_SERVER", { code: invite.split("/").pop() }); setInvite(""); }} className="bg-red-700 px-6 py-3 rounded-lg font-bold hover:bg-red-600">
              เพิ่ม
            </button>
          </div>
          <div className="flex flex-col gap-3">
            {servers.map((s: any) => (
              <div key={s.id} className="bg-[#1a0000] p-4 rounded-lg flex items-center justify-between border border-red-900/30">
                <div className="flex items-center gap-3">
                  <img src={s.logo} className="w-10 h-10 rounded-full" alt="" />
                  <h3 className="font-bold">{s.name}</h3>
                </div>
                <button onClick={() => handleAction("DELETE_SERVER", { id: s.id })} className="text-red-500 hover:text-red-400 font-bold px-4">ลบ</button>
              </div>
            ))}
          </div>
        </div>
      </div>
    </main>
  );
}
