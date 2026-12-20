import { NextRequest, NextResponse } from 'next/server';
import { deleteInquiry, updateInquiry } from '@/lib/store';

export async function PATCH(
  req: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await context.params;
    const body = await req.json();
    const updated = updateInquiry(id, body);
    if (!updated) {
      return NextResponse.json({ error: 'Inquiry not found.' }, { status: 404 });
    }
    return NextResponse.json({ inquiry: updated });
  } catch {
    return NextResponse.json({ error: 'Invalid update payload.' }, { status: 400 });
  }
}

export async function DELETE(
  _req: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  const { id } = await context.params;
  const removed = deleteInquiry(id);
  if (!removed) {
    return NextResponse.json({ error: 'Inquiry not found.' }, { status: 404 });
  }
  return NextResponse.json({ ok: true });
}
