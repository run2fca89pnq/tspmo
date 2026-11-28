import { sql } from "../../../lib/db";
import { NextResponse } from "next/server";

export async function GET() {
    const categories = await sql`SELECT *
    FROM categories`;
        return NextResponse.json(categories);
}

export async function POST(request:
    Request) {
        const { name } = await request.json();
            const[NewCategory] = await sql`
            INSERT INTO categories (name) VALUES (${name}) RETURNING *
            `;
            return NextResponse.json(NewCategory, { status: 201 });
    }