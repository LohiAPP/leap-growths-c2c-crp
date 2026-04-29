import { NextResponse } from "next/server";
import { Pool } from "pg";

export async function GET() {
  const pool = new Pool({
    connectionString: process.env.DATABASE_URL,
    ssl: { rejectUnauthorized: false },
  });

  try {
    // Ensure table exists
    await pool.query(`
      CREATE TABLE IF NOT EXISTS submissions (
        id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        data JSONB NOT NULL
      );
    `);

    const result = await pool.query(
      "SELECT id, created_at, data FROM submissions ORDER BY created_at DESC"
    );

    return NextResponse.json({
      success: true,
      data: result.rows,
    });
  } catch (error: any) {
    return NextResponse.json(
      {
        success: false,
        message: error.message || "Error fetching records",
      },
      { status: 500 }
    );
  } finally {
    await pool.end();
  }
}

export async function POST(request: Request) {
  const pool = new Pool({
    connectionString: process.env.DATABASE_URL,
    ssl: { rejectUnauthorized: false },
  });

  try {
    const body = await request.json();

    // Ensure table exists
    await pool.query(`
      CREATE TABLE IF NOT EXISTS submissions (
        id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        data JSONB NOT NULL
      );
    `);

    const result = await pool.query(
      "INSERT INTO submissions (data) VALUES ($1) RETURNING id, created_at",
      [body]
    );

    return NextResponse.json(
      {
        success: true,
        id: result.rows[0].id,
        created_at: result.rows[0].created_at,
      },
      { status: 201 }
    );
  } catch (error: any) {
    return NextResponse.json(
      {
        success: false,
        message: error.message || "Error creating record",
      },
      { status: 500 }
    );
  } finally {
    await pool.end();
  }
}
