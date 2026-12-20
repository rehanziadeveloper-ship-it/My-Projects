import { NextRequest, NextResponse } from 'next/server';
import { createInquiry, listInquiries } from '@/lib/store';

export async function GET() {
  const inquiries = listInquiries();
  return NextResponse.json({ inquiries });
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    if (!body?.customerName && !body?.destination) {
      return NextResponse.json(
        { error: 'Customer name or destination is required.' },
        { status: 400 }
      );
    }
    const created = createInquiry(body);
    return NextResponse.json({ inquiry: created }, { status: 201 });
  } catch {
    return NextResponse.json({ error: 'Invalid request payload.' }, { status: 400 });
  }
}
