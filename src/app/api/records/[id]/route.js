import { NextResponse } from 'next/server';
import { connectToDatabase } from '@/lib/db';
import Record from '@/models/Record';

export async function GET(request, { params }) {
  try {
    await connectToDatabase();
    const { id } = await params;
    const record = await Record.findById(id);

    if (!record) {
      return NextResponse.json({ message: 'Record not found' }, { status: 404 });
    }

    return NextResponse.json(record);
  } catch (error) {
    console.error('App Router fetch record by ID error:', error);
    return NextResponse.json({ message: 'Error fetching record' }, { status: 500 });
  }
}
