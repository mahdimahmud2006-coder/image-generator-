import { NextResponse } from "next/server";
import fs from "fs/promises";
import path from "path";

const DB_PATH = path.join(process.cwd(), "data", "db.json");

interface Share {
  code: string;
  imageUrl: string;
  prompt: string;
  createdAt: string;
}

interface Database {
  shares: Share[];
}

export async function POST(request: Request) {
  try {
    const { code, imageUrl, prompt } = await request.json();

    if (!code || !imageUrl) {
      return NextResponse.json({ error: "Missing data" }, { status: 400 });
    }

    // Read existing data
    let db: Database = { shares: [] };
    try {
      const data = await fs.readFile(DB_PATH, "utf-8");
      db = JSON.parse(data) as Database;
    } catch (e) {
      // Use default if file doesn't exist
    }

    // Check if code already exists
    if (db.shares.some((s) => s.code === code)) {
       // Code exists, we skip to avoid duplicates
    } else {
      db.shares.push({ 
        code, 
        imageUrl, 
        prompt: prompt || "Vision", 
        createdAt: new Date().toISOString() 
      });
      await fs.writeFile(DB_PATH, JSON.stringify(db, null, 2));
    }

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Share API Error:", error);
    return NextResponse.json({ error: "Server error" }, { status: 500 });
  }
}

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const code = searchParams.get("code");

  if (!code) return NextResponse.json({ error: "No code" }, { status: 400 });

  try {
    const data = await fs.readFile(DB_PATH, "utf-8");
    const db = JSON.parse(data) as Database;
    const share = db.shares.find((s) => s.code === code);

    if (!share) return NextResponse.json({ error: "Not found" }, { status: 404 });

    return NextResponse.json(share);
  } catch (error) {
    return NextResponse.json({ error: "Not found" }, { status: 404 });
  }
}
