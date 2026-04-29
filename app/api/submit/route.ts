import { NextResponse } from 'next/server';
import { query } from '@/lib/db';

export async function POST(request: Request) {
  try {
    const payload = await request.json();
    
    if (!payload || typeof payload !== 'object') {
      return NextResponse.json({
        success: false,
        message: 'Invalid submission payload'
      }, { status: 400 });
    }

    if (!payload.studentInfo || !payload.studentInfo.fullName) {
      return NextResponse.json({
        success: false,
        message: 'Missing student credentials: fullName required'
      }, { status: 400 });
    }

    // Ensure the submissions table exists
    await query(`
      CREATE TABLE IF NOT EXISTS submissions (
        id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        data JSONB NOT NULL
      );
    `);

    // Insert response payload directly into JSONB
    const res = await query(
      `INSERT INTO submissions (data) VALUES ($1) RETURNING id, created_at`,
      [payload]
    );

    return NextResponse.json({
      success: true,
      id: res.rows[0].id,
      created_at: res.rows[0].created_at
    }, { status: 201 });

  } catch (error: any) {
    console.error('Error recording form submission:', error);
    return NextResponse.json({
      success: false,
      message: error.message || 'Internal Server Error'
    }, { status: 500 });
  }
}
