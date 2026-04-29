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

export async function DELETE(request: Request) {
  const pool = new Pool({
    connectionString: process.env.DATABASE_URL,
    ssl: { rejectUnauthorized: false },
  });

  try {
    const { searchParams } = new URL(request.url);
    const id = searchParams.get('id');

    if (id) {
      await pool.query('DELETE FROM submissions WHERE id = $1', [id]);
      return NextResponse.json({ success: true, message: 'Record deleted' });
    }

    const body = await request.json().catch(() => ({}));
    const { ids } = body;

    if (!ids || !Array.isArray(ids) || ids.length === 0) {
      return NextResponse.json(
        { success: false, message: 'Missing ID(s) for deletion' },
        { status: 400 }
      );
    }

    await pool.query('DELETE FROM submissions WHERE id = ANY($1)', [ids]);
    return NextResponse.json({ success: true, message: `${ids.length} records deleted` });
  } catch (error: any) {
    return NextResponse.json(
      { success: false, message: error.message || 'Error deleting record(s)' },
      { status: 500 }
    );
  } finally {
    await pool.end();
  }
}

