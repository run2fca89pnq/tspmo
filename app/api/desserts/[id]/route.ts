import { sql } from "../../../../lib/db";
import { NextResponse } from "next/server";

type Context = { params: Promise<{ id: string }> };

export async function GET(_req: Request, { params }: Context) {
  try {
    const { id } = await params;
    const [dessert] = await sql`SELECT * FROM desserts WHERE id = ${Number(id)}`;
   
    if (!dessert) {
      return NextResponse.json({ error: "Десерт не найден" }, { status: 404 });
    }
   
    return NextResponse.json(dessert, { status: 200 });
  } catch (e: any) {
    return NextResponse.json({ error: e.message }, { status: 500 });
  }
}

export async function PUT(request: Request, { params }: Context) {
  try {
    const { id } = await params;
    const body = await request.json();
    const { title, price } = body;

    const result = await sql`
      UPDATE desserts
      SET title = ${title}, price = ${Number(price)}
      WHERE id = ${Number(id)}
      RETURNING *
    `;

    const updated = result[0];

    if (!updated) {
      return NextResponse.json({ error: "Десерт не найден" }, { status: 404 });
    }

    return NextResponse.json(updated, { status: 200 });
  } catch (e: any) {
    return NextResponse.json({ error: e.message }, { status: 500 });
  }
}

export async function DELETE(_req: Request, { params }: Context) {
  try {
    const { id } = await params;
    const result = await sql`
      DELETE FROM desserts
      WHERE id = ${Number(id)}
      RETURNING id
    `;

    if (result.length === 0) {
      return NextResponse.json({ error: "Десерт не найден" }, { status: 404 });
    }

    return new Response(null, { status: 204 });
  } catch (e: any) {
    return NextResponse.json({ error: e.message }, { status: 500 });
  }
}