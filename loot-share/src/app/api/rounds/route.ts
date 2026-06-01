import { NextRequest, NextResponse } from 'next/server'
import { getRounds, getParticipants, getDrops, createRound } from '@/lib/sheets'

export async function GET() {
  try {
    const [rounds, participants, drops] = await Promise.all([
      getRounds(),
      getParticipants(),
      getDrops(),
    ])

    const result = rounds.map(round => {
      const roundParticipants = participants.filter(p => p.round_id === round.id)
      const roundDrops = drops.filter(d => d.round_id === round.id)
      const totalM = roundDrops.reduce((sum, d) => sum + d.price, 0)
      const sharePerPerson = roundParticipants.length > 0
        ? Math.round(totalM / roundParticipants.length)
        : 0

      return {
        ...round,
        participants: roundParticipants,
        drops: roundDrops,
        total_m: totalM,
        share_per_person: sharePerPerson,
      }
    })

    result.sort((a, b) => b.created_at.localeCompare(a.created_at))

    return NextResponse.json(result)
  } catch (error) {
    console.error('Error fetching rounds:', error)
    return NextResponse.json(
      { error: 'Failed to fetch rounds' },
      { status: 500 }
    )
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { date, period, participants, drops } = body

    if (!date || !period || !participants?.length) {
      return NextResponse.json(
        { error: 'Missing required fields: date, period, participants' },
        { status: 400 }
      )
    }

    const roundId = await createRound({ date, period, participants, drops })
    return NextResponse.json({ id: roundId }, { status: 201 })
  } catch (error) {
    console.error('Error creating round:', error)
    return NextResponse.json(
      { error: 'Failed to create round' },
      { status: 500 }
    )
  }
}
