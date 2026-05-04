import { NextResponse } from 'next/server';
import pool from '@/lib/db';

export async function GET() {
  try {
    // Test koneksi database dengan melakukan query waktu saat ini
    const result = await pool.query('SELECT NOW() as current_time');
    
    return NextResponse.json({
      service: 'siswa-service',
      message: 'Database connection successful!',
      data: result.rows[0]
    }, { status: 200 });

  } catch (error) {
    console.error('Database connection error:', error);
    return NextResponse.json({
      service: 'siswa-service',
      error: 'Failed to connect to database',
      details: error.message
    }, { status: 500 });
  }
}
