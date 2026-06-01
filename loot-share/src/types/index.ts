export interface Round {
  id: string
  date: string
  period: 'เช้า' | 'บ่าย'
  created_at: string
}

export interface Participant {
  id: string
  round_id: string
  name: string
}

export interface Drop {
  id: string
  round_id: string
  item_name: string
  price: number
}

export interface RoundWithDetails extends Round {
  participants: Participant[]
  drops: Drop[]
  total_m: number
  share_per_person: number
}

export interface PersonSummary {
  name: string
  total_m: number
  rounds: number
}
