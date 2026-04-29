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
}
