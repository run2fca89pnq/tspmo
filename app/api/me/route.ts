import { auth } from "../../../lib/auth";
import { sql } from "../../../lib/db";
import { headers } from "next/headers";
import { NextResponse } from "next/server";

export async function GET() {
  try {
    const session = await auth.api.getSession({
      headers: await headers(),
    });

    if (!session?.user?.email) {
      return NextResponse.json({ role: "guest" });
    }

    const [user] = await sql`
      SELECT role FROM public."user" WHERE email = ${session.user.email}
    `;

    return NextResponse.json({ role: user?.role || "user" });
  } catch (e) {
    return NextResponse.json({ role: "user" });
  }
}
