import { NextResponse } from 'next/server'
import { deleteRound } from '@/lib/sheets'

export async function DELETE(
  _request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params
    await deleteRound(id)
    return NextResponse.json({ success: true })
  } catch (error) {
    console.error('Error deleting round:', error)
    return NextResponse.json(
      { error: 'Failed to delete round' },
      { status: 500 }
    )
  }
}
