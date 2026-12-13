"use client";
import { useEffect, useState, useRef } from "react";
import { Orbitron, Montserrat } from "next/font/google";
import Image from "next/image";

const orbitron = Orbitron({ subsets: ["latin"], weight: ["700", "900"] });
const montserrat = Montserrat({ subsets: ["latin"], weight: ["600", "800"] });

export default function Home() {
  const [servers, setServers] = useState<any[]>([]);
  const [musicUrl, setMusicUrl] = useState("");
  const [isPlaying, setIsPlaying] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  useEffect(() => {
    fetch("/api/data").then(res => res.json()).then(data => {
      setServers(data.servers || []);
      setMusicUrl(data.bgMusicUrl || "");
    });
  }, []);

  const toggleMusic = () => {
    if (!audioRef.current) return;
    if (isPlaying) audioRef.current.pause();
    else audioRef.current.play();
    setIsPlaying(!isPlaying);
  };

  return (
    <main className="relative min-h-screen bg-[#0a0000] text-white overflow-hidden">
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-gradient-to-br from-black via-[#1a0000] to-black" />
        <div className="absolute top-20 left-10 w-72 h-72 bg-red-600/20 rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-10 right-20 w-96 h-96 bg-red-900/30 rounded-full blur-3xl animate-pulse" />
      </div>

      {musicUrl && <audio ref={audioRef} src={musicUrl} loop />}
      <button onClick={toggleMusic} className="fixed top-4 right-4 z-50 bg-[#120000]/80 backdrop-blur px-4 py-2 rounded-full border border-red-900/50 hover:bg-[#1a0000] text-red-400">
        {isPlaying ? "⏸ หยุดเพลง" : "▶ เปิดเพลง"}
      </button>

      <div className="relative z-10 max-w-4xl mx-auto p-6 pt-20">
        <header className="text-center mb-12">
          <h1 className={`${orbitron.className} text-5xl md:text-7xl font-black tracking-widest uppercase text-transparent bg-clip-text bg-gradient-to-r from-red-500 via-red-600 to-red-900 drop-shadow-[0_0_20px_rgba(220,38,38,0.8)]`}>
            Partner
          </h1>
          <p className={`${montserrat.className} text-red-400/70 mt-2 tracking-widest text-sm uppercase`}>
            Discord Server Directory
          </p>
        </header>

        <div className="flex flex-col gap-3">
          {servers.map((s) => (
            <div key={s.id} className="group flex items-center justify-between bg-[#120000]/80 backdrop-blur-md p-4 rounded-xl border border-red-900/30 hover:border-red-500/60 transition-all duration-300 hover:scale-[1.02] hover:shadow-[0_0_20px_rgba(220,38,38,0.3)]">
              <div className="flex items-center gap-4">
                <div className="relative">
                  <div className="absolute inset-0 bg-red-600 blur-md opacity-0 group-hover:opacity-40 transition-opacity rounded-lg" />
                  <Image src={s.logo} alt={s.name} width={56} height={56} className="rounded-lg relative z-10" />
                </div>
                <h3 className="text-white font-bold text-lg">{s.name}</h3>
              </div>
              <a href={s.invite} target="_blank" rel="noopener noreferrer" className="bg-red-700 hover:bg-red-600 text-white font-bold px-5 py-2 rounded-lg transition-all duration-300 transform group-hover:scale-105 shadow-lg shadow-red-900/50 border border-red-500/50">
                Join
              </a>
            </div>
          ))}
        </div>
      </div>
    </main>
  );
}
