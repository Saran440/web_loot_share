'use client'

import { RoundWithDetails } from '@/types'

interface Props {
  rounds: RoundWithDetails[]
  onDeleted: () => void
}

export default function RoundList({ rounds, onDeleted }: Props) {
  async function handleDelete(id: string) {
    if (!confirm('ลบรอบนี้?')) return
    try {
      await fetch(`/api/rounds/${id}`, { method: 'DELETE' })
      onDeleted()
    } catch (err) {
      console.error(err)
    }
  }

  if (!rounds.length) {
    return (
      <div className="bg-white rounded-xl shadow-sm border p-6 text-center text-gray-500">
        ยังไม่มีรอบ
      </div>
    )
  }

  return (
    <div className="space-y-3">
      {rounds.map(round => (
        <div key={round.id} className="bg-white rounded-xl shadow-sm border p-5">
          <div className="flex items-start justify-between mb-3">
            <div>
              <div className="flex items-center gap-2">
                <span className="text-sm font-medium text-gray-900">
                  {round.date}
                </span>
                <span className={`px-2 py-0.5 rounded-full text-xs font-medium ${
                  round.period === 'เช้า'
                    ? 'bg-amber-100 text-amber-800'
                    : 'bg-blue-100 text-blue-800'
                }`}>
                  {round.period}
                </span>
              </div>
              <p className="text-xs text-gray-500 mt-0.5">
                {round.participants.map(p => p.name).join(', ')}
              </p>
            </div>
            <button
              onClick={() => handleDelete(round.id)}
              className="text-gray-400 hover:text-red-500 text-sm"
            >
              🗑
            </button>
          </div>

          {round.drops.length > 0 && (
            <div className="mb-3">
              <table className="w-full text-xs">
                <thead>
                  <tr className="text-gray-500 border-b">
                    <th className="text-left py-1 font-medium">ของ</th>
                    <th className="text-right py-1 font-medium">ราคา (M)</th>
                  </tr>
                </thead>
                <tbody>
                  {round.drops.map((drop, i) => (
                    <tr key={i} className="border-b last:border-0">
                      <td className="py-1 text-gray-700">{drop.item_name}</td>
                      <td className="py-1 text-right text-gray-700">{drop.price.toLocaleString()}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          <div className="flex justify-between items-center pt-2 border-t">
            <span className="text-sm text-gray-600">
              {round.participants.length} คน × {round.share_per_person.toLocaleString()} M
            </span>
            <span className="text-sm font-bold text-indigo-600">
              รวม {round.total_m.toLocaleString()} M
            </span>
          </div>
        </div>
      ))}
    </div>
  )
}
