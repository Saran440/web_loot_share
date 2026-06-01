import { RoundWithDetails, PersonSummary } from '@/types'

export async function fetchRounds(): Promise<RoundWithDetails[]> {
  const res = await fetch('/api/rounds')
  if (!res.ok) throw new Error('Failed to fetch')
  return res.json()
}

export async function createRound(data: {
  date: string
  period: string
  participants: string[]
  drops: { item_name: string; price: number }[]
}) {
  const res = await fetch('/api/rounds', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data),
  })
  if (!res.ok) throw new Error('Failed to create')
  return res.json()
}

export async function deleteRound(id: string) {
  const res = await fetch(`/api/rounds/${id}`, { method: 'DELETE' })
  if (!res.ok) throw new Error('Failed to delete')
  return res.json()
}

export async function fetchSummary(): Promise<PersonSummary[]> {
  const res = await fetch('/api/summary')
  if (!res.ok) throw new Error('Failed to fetch')
  return res.json()
}
