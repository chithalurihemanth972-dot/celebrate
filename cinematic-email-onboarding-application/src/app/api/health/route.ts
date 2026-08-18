import { db } from "@/db";
import { sql } from "drizzle-orm";

export const dynamic = "force-dynamic";

export async function GET() {
  try {
    await db.execute(sql`select 1`);
    return Response.json({ ok: true, success: true, message: "Server is running" });
  } catch {
    return Response.json({ ok: false, success: false, message: "Database connection failed" }, { status: 500 });
  }
}
