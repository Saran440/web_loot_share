'use client'

import { useState } from 'react'

interface Props {
  onCreated: () => void
}

export default function AddRoundForm({ onCreated }: Props) {
  const [date, setDate] = useState(new Date().toISOString().split('T')[0])
  const [period, setPeriod] = useState<'เช้า' | 'บ่าย'>('เช้า')
  const [participantsText, setParticipantsText] = useState('')
  const [drops, setDrops] = useState([{ item_name: '', price: 0 }])
  const [saving, setSaving] = useState(false)

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    const participants = participantsText
      .split('\n')
      .map(s => s.trim())
      .filter(Boolean)
    const validDrops = drops.filter(d => d.item_name.trim() && d.price > 0)

    if (!participants.length) return

    setSaving(true)
    try {
      await fetch('/api/rounds', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          date,
          period,
          participants,
          drops: validDrops,
        }),
      })
      setParticipantsText('')
      setDrops([{ item_name: '', price: 0 }])
      onCreated()
    } catch (err) {
      console.error(err)
    } finally {
      setSaving(false)
    }
  }

  function addDrop() {
    setDrops([...drops, { item_name: '', price: 0 }])
  }

  function removeDrop(i: number) {
    setDrops(drops.filter((_, idx) => idx !== i))
  }

  function updateDrop(i: number, field: keyof (typeof drops)[0], value: string | number) {
    const next = [...drops]
    ;(next[i] as any)[field] = value
    setDrops(next)
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4 bg-white rounded-xl shadow-sm border p-6">
      <h2 className="text-lg font-semibold text-gray-900">➕ เพิ่มรอบใหม่</h2>

      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">วันที่</label>
          <input
            type="date"
            value={date}
            onChange={e => setDate(e.target.value)}
            className="w-full rounded-lg border-gray-300 border px-3 py-2 text-sm focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
            required
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">รอบ</label>
          <select
            value={period}
            onChange={e => setPeriod(e.target.value as 'เช้า' | 'บ่าย')}
            className="w-full rounded-lg border-gray-300 border px-3 py-2 text-sm focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
          >
            <option value="เช้า">เช้า</option>
            <option value="บ่าย">บ่าย</option>
          </select>
        </div>
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">
          ผู้เข้าร่วม (บรรทัดละ 1 คน)
        </label>
        <textarea
          value={participantsText}
          onChange={e => setParticipantsText(e.target.value)}
          rows={3}
          placeholder="A&#10;B&#10;C"
          className="w-full rounded-lg border-gray-300 border px-3 py-2 text-sm focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
          required
        />
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">ของที่ดรอป</label>
        <div className="space-y-2">
          {drops.map((drop, i) => (
            <div key={i} className="flex gap-2 items-start">
              <input
                type="text"
                value={drop.item_name}
                onChange={e => updateDrop(i, 'item_name', e.target.value)}
                placeholder="ชื่อของ"
                className="flex-1 rounded-lg border-gray-300 border px-3 py-2 text-sm focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
              />
              <input
                type="number"
                value={drop.price || ''}
                onChange={e => updateDrop(i, 'price', parseInt(e.target.value) || 0)}
                placeholder="ราคา M"
                className="w-32 rounded-lg border-gray-300 border px-3 py-2 text-sm focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
                min={0}
              />
              {drops.length > 1 && (
                <button
                  type="button"
                  onClick={() => removeDrop(i)}
                  className="p-2 text-red-500 hover:text-red-700"
                >
                  ✕
                </button>
              )}
            </div>
          ))}
        </div>
        <button
          type="button"
          onClick={addDrop}
          className="mt-2 text-sm text-indigo-600 hover:text-indigo-800"
        >
          + เพิ่มของ
        </button>
      </div>

      <button
        type="submit"
        disabled={saving}
        className="w-full bg-indigo-600 text-white py-2.5 rounded-lg font-medium hover:bg-indigo-700 disabled:opacity-50 transition-colors"
      >
        {saving ? 'กำลังบันทึก...' : 'บันทึก'}
      </button>
    </form>
  )
}
