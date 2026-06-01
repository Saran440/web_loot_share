'use client'

import { useEffect, useState } from 'react'
import AddRoundForm from '@/components/AddRoundForm'
import RoundList from '@/components/RoundList'
import SummaryTable from '@/components/SummaryTable'
import { RoundWithDetails, PersonSummary } from '@/types'

export default function Home() {
  const [rounds, setRounds] = useState<RoundWithDetails[]>([])
  const [summary, setSummary] = useState<PersonSummary[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [showForm, setShowForm] = useState(false)

  async function loadData() {
    setLoading(true)
    setError('')
    try {
      const [r, s] = await Promise.all([
        fetch('/api/rounds').then(res => {
          if (!res.ok) throw new Error('Failed')
          return res.json()
        }),
        fetch('/api/summary').then(res => {
          if (!res.ok) throw new Error('Failed')
          return res.json()
        }),
      ])
      setRounds(r)
      setSummary(s)
    } catch (err) {
      setError('โหลดข้อมูลไม่สำเร็จ กรุณาลองใหม่')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    loadData()
  }, [])

  return (
    <div className="max-w-3xl mx-auto px-4 py-6 space-y-6">
      <header className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">🎯 Loot Share</h1>
          <p className="text-sm text-gray-500 mt-0.5">ระบบคำนวณแบ่งของดรอป</p>
        </div>
        <button
          onClick={() => setShowForm(!showForm)}
          className="bg-indigo-600 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-indigo-700 transition-colors"
        >
          {showForm ? '✕ ปิด' : '+ เพิ่มรอบ'}
        </button>
      </header>

      {error && (
        <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg text-sm">
          {error}
        </div>
      )}

      {showForm && (
        <AddRoundForm onCreated={() => {
          setShowForm(false)
          loadData()
        }} />
      )}

      <SummaryTable data={summary} />

      <section>
        <h2 className="text-lg font-semibold text-gray-900 mb-3">📋 ประวัติรอบ</h2>
        {loading ? (
          <div className="text-center py-8 text-gray-500">กำลังโหลด...</div>
        ) : (
          <RoundList rounds={rounds} onDeleted={loadData} />
        )}
      </section>
    </div>
  )
}
