import { NextResponse } from 'next/server'
import { getRounds, getParticipants, getDrops } from '@/lib/sheets'

export async function GET() {
  try {
    const [rounds, participants, drops] = await Promise.all([
      getRounds(),
      getParticipants(),
      getDrops(),
    ])

    const personTotals: Record<string, { total_m: number; rounds: Set<string> }> = {}

    for (const round of rounds) {
      const roundParticipants = participants.filter(p => p.round_id === round.id)
      const roundDrops = drops.filter(d => d.round_id === round.id)
      const totalM = roundDrops.reduce((sum, d) => sum + d.price, 0)
      const sharePerPerson = roundParticipants.length > 0
        ? Math.round(totalM / roundParticipants.length)
        : 0

      for (const p of roundParticipants) {
        if (!personTotals[p.name]) {
          personTotals[p.name] = { total_m: 0, rounds: new Set() }
        }
        personTotals[p.name].total_m += sharePerPerson
        personTotals[p.name].rounds.add(round.id)
      }
    }

    const summary = Object.entries(personTotals)
      .map(([name, data]) => ({
        name,
        total_m: data.total_m,
        rounds: data.rounds.size,
      }))
      .sort((a, b) => b.total_m - a.total_m)

    return NextResponse.json(summary)
  } catch (error) {
    console.error('Error fetching summary:', error)
    return NextResponse.json(
      { error: 'Failed to fetch summary' },
      { status: 500 }
    )
  }
}
