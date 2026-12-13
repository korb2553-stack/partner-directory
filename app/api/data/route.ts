import { NextResponse } from "next/server";
import fs from "fs/promises";
import path from "path";
import { cookies } from "next/headers";

const dbPath = path.join(process.cwd(), "data", "db.json");

async function readDB() {
  const data = await fs.readFile(dbPath, "utf-8");
  return JSON.parse(data);
}
async function writeDB(data: any) {
  await fs.writeFile(dbPath, JSON.stringify(data, null, 2));
}

export async function GET() {
  const db = await readDB();
  return NextResponse.json(db);
}

export async function POST(req: Request) {
  const cookieStore = cookies();
  const isAdmin = cookieStore.get("admin_token")?.value === process.env.ADMIN_PASSWORD;

  if (!isAdmin) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const body = await req.json();
  const db = await readDB();

  if (body.action === "ADD_SERVER") {
    const res = await fetch(`https://discord.com/api/v10/invites/${body.code}`);
    if (!res.ok) return NextResponse.json({ error: "ลิงก์ไม่ถูกต้อง" }, { status: 400 });
    const discordData = await res.json();
    const guild = discordData.guild;

    db.servers.push({
      id: guild.id,
      name: guild.name,
      logo: guild.icon ? `https://cdn.discordapp.com/icons/${guild.id}/${guild.icon}.png` : "/default-logo.png",
      invite: `https://discord.gg/${body.code}`
    });
  } else if (body.action === "DELETE_SERVER") {
    db.servers = db.servers.filter((s: any) => s.id !== body.id);
  } else if (body.action === "SET_MUSIC") {
    db.bgMusicUrl = body.url;
  }

  await writeDB(db);
  return NextResponse.json({ success: true });
}
