'use client'

import { PersonSummary } from '@/types'

interface Props {
  data: PersonSummary[]
}

export default function SummaryTable({ data }: Props) {
  if (!data.length) {
    return (
      <div className="bg-white rounded-xl shadow-sm border p-6 text-center text-gray-500">
        ยังไม่มีข้อมูล
      </div>
    )
  }

  const totalM = data.reduce((sum, p) => sum + p.total_m, 0)

  return (
    <div className="bg-white rounded-xl shadow-sm border overflow-hidden">
      <div className="px-6 py-4 border-b bg-gray-50">
        <h2 className="text-lg font-semibold text-gray-900">📊 สรุปยอดรวม</h2>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b bg-gray-50">
              <th className="text-left px-6 py-3 font-medium text-gray-600">ลำดับ</th>
              <th className="text-left px-6 py-3 font-medium text-gray-600">ชื่อ</th>
              <th className="text-center px-6 py-3 font-medium text-gray-600">จำนวนรอบ</th>
              <th className="text-right px-6 py-3 font-medium text-gray-600">รวม (M)</th>
              <th className="text-right px-6 py-3 font-medium text-gray-600">สัดส่วน</th>
            </tr>
          </thead>
          <tbody>
            {data.map((person, i) => (
              <tr key={person.name} className="border-b last:border-0 hover:bg-gray-50">
                <td className="px-6 py-3 text-gray-500">{i + 1}</td>
                <td className="px-6 py-3 font-medium text-gray-900">{person.name}</td>
                <td className="px-6 py-3 text-center text-gray-600">{person.rounds}</td>
                <td className="px-6 py-3 text-right font-semibold text-gray-900">
                  {person.total_m.toLocaleString()}
                </td>
                <td className="px-6 py-3 text-right text-gray-600">
                  {totalM > 0 ? `${((person.total_m / totalM) * 100).toFixed(1)}%` : '-'}
                </td>
              </tr>
            ))}
          </tbody>
          <tfoot>
            <tr className="border-t-2 border-gray-300 bg-gray-50 font-semibold">
              <td colSpan={3} className="px-6 py-3 text-gray-700">รวมทั้งหมด</td>
              <td className="px-6 py-3 text-right text-gray-900">{totalM.toLocaleString()} M</td>
              <td className="px-6 py-3 text-right text-gray-600">100%</td>
            </tr>
          </tfoot>
        </table>
      </div>
    </div>
  )
}
