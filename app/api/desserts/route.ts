import { error } from "console";
import { sql } from "../../../lib/db";
import { NextResponse } from "next/server";

export async function GET() {
    const data = await sql`SELECT *
    FROM desserts`;
        return NextResponse.json(data);
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { title, description, price, category_id } = body;

    const [newDessert] = await sql`
      INSERT INTO desserts (title, description, price, category_id)
      VALUES (${title}, ${description || ''}, ${Number(price)}, ${Number(category_id)})
      RETURNING *
    `;
    return NextResponse.json(newDessert, { status: 201 });
  } catch (e: any) {
   
    return NextResponse.json({ error: e.message || String(e) }, { status: 500 });
  }
}