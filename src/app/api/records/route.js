import { NextResponse } from 'next/server';
import { connectToDatabase } from '@/lib/db';
import Record from '@/models/Record';

export async function GET(request) {
  try {
    await connectToDatabase();
    const records = await Record.find({}).sort({ createdAt: -1 });
    return NextResponse.json(records);
  } catch (error) {
    console.error('App Router fetch records error:', error);
    return NextResponse.json({ message: 'Error fetching records' }, { status: 500 });
  }
}
