import { NextResponse } from 'next/server';
import { query } from '@/lib/db';

export async function GET() {
  try {
    // Ensure the submissions table exists before querying
    await query(`
      CREATE TABLE IF NOT EXISTS submissions (
        id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        data JSONB NOT NULL
      );
    `);

    const res = await query(`
      SELECT id, created_at, data 
      FROM submissions 
      ORDER BY created_at DESC
    `);
    
    return NextResponse.json({
      success: true,
      data: res.rows
    });
  } catch (error: any) {
    return NextResponse.json({
      success: false,
      message: error.message || 'Error fetching records'
    }, { status: 500 });
  }
}
export async function DELETE(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const id = searchParams.get('id');
    
    if (!id) {
      return NextResponse.json({ success: false, message: 'Missing submission ID' }, { status: 400 });
    }

    await query(`DELETE FROM submissions WHERE id = $1`, [id]);
    
    return NextResponse.json({ success: true });
  } catch (error: any) {
    return NextResponse.json({
      success: false,
      message: error.message || 'Error deleting record'
    }, { status: 500 });
  }
export async function PUT(request: Request) {
  try {
    const { id, data } = await request.json();
    if (!id || !data) {
      return NextResponse.json({ success: false, message: 'Missing ID or data body' }, { status: 400 });
    }

    await query(`UPDATE submissions SET data = $1 WHERE id = $2`, [data, id]);
    return NextResponse.json({ success: true });
  } catch (error: any) {
    return NextResponse.json({
      success: false,
      message: error.message || 'Error updating record'
    }, { status: 500 });
  }
}

export async function POST(request: Request) {
  try {
    const { data } = await request.json();
    if (!data) {
      return NextResponse.json({ success: false, message: 'Missing data payload' }, { status: 400 });
    }

    const res = await query(
      `INSERT INTO submissions (data) VALUES ($1) RETURNING id, created_at`,
      [data]
    );

    return NextResponse.json({
      success: true,
      id: res.rows[0].id,
      created_at: res.rows[0].created_at
    }, { status: 201 });
  } catch (error: any) {
    return NextResponse.json({
      success: false,
      message: error.message || 'Error creating record'
    }, { status: 500 });
  }
}
