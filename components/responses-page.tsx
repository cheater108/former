'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { Download, LogOut, Trash2 } from 'lucide-react'

type FormData = {
  id: string
  name: string
  mobile: string
  email: string
  company: string
  country: string
  timestamp: string
}

interface ResponsesPageProps {
  responses: FormData[]
  onDelete: (id: string) => void
  onLogout: () => void
  onBackToForm: () => void
}

export default function ResponsesPage({
  responses,
  onDelete,
  onLogout,
  onBackToForm,
}: ResponsesPageProps) {
  const downloadCSV = () => {
    if (responses.length === 0) {
      alert('No responses to download')
      return
    }

    const headers = ['ID', 'Name', 'Mobile', 'Email', 'Company', 'Country', 'Timestamp']
    const rows = responses.map((r) => [
      r.id,
      r.name,
      r.mobile,
      r.email,
      r.company,
      r.country,
      r.timestamp,
    ])

    const csvContent = [
      headers.join(','),
      ...rows.map((row) =>
        row.map((cell) => `"${cell}"`).join(',')
      ),
    ].join('\n')

    const blob = new Blob([csvContent], { type: 'text/csv' })
    const url = window.URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = `form-responses-${new Date().toISOString().split('T')[0]}.csv`
    document.body.appendChild(a)
    a.click()
    document.body.removeChild(a)
    window.URL.revokeObjectURL(url)
  }

  return (
    <div className="space-y-6">
      {/* Tabs */}
      <div className="flex gap-2 border-b border-black/10 justify-between items-center">
        <div className="flex gap-2">
          <button
            onClick={onBackToForm}
            className="px-4 py-2 text-black/50 font-semibold text-sm hover:text-black"
          >
            Form
          </button>
          <button className="px-4 py-2 border-b-2 border-black font-semibold text-sm">
            View Responses
          </button>
        </div>

        <button
          onClick={onLogout}
          className="flex items-center gap-2 px-4 py-2 text-black/50 font-semibold text-sm hover:text-black"
        >
          <LogOut size={16} />
          Logout
        </button>
      </div>

      {/* Responses Card */}
      <Card className="border border-black/10 bg-white p-6">
        <div className="flex justify-between items-center mb-6">
          <h1 className="text-2xl font-bold text-black">
            Form Responses ({responses.length})
          </h1>
          <Button
            onClick={downloadCSV}
            className="flex items-center gap-2 bg-black text-white hover:bg-black/80 font-semibold"
          >
            <Download size={16} />
            Download CSV
          </Button>
        </div>

        {responses.length === 0 ? (
          <div className="py-12 text-center">
            <p className="text-black/50">No responses yet</p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead className="border-b border-black/10">
                <tr className="bg-black/5">
                  <th className="px-4 py-3 text-left font-semibold text-black">Name</th>
                  <th className="px-4 py-3 text-left font-semibold text-black">Mobile</th>
                  <th className="px-4 py-3 text-left font-semibold text-black">Email</th>
                  <th className="px-4 py-3 text-left font-semibold text-black">Company</th>
                  <th className="px-4 py-3 text-left font-semibold text-black">Country</th>
                  <th className="px-4 py-3 text-left font-semibold text-black">Submitted</th>
                  <th className="px-4 py-3 text-center font-semibold text-black">Action</th>
                </tr>
              </thead>
              <tbody>
                {responses.map((response) => (
                  <tr
                    key={response.id}
                    className="border-b border-black/10 hover:bg-black/5 transition"
                  >
                    <td className="px-4 py-3 text-black">{response.name}</td>
                    <td className="px-4 py-3 text-black">{response.mobile}</td>
                    <td className="px-4 py-3 text-black text-xs">{response.email}</td>
                    <td className="px-4 py-3 text-black">{response.company}</td>
                    <td className="px-4 py-3 text-black">{response.country}</td>
                    <td className="px-4 py-3 text-black/50 text-xs">{response.timestamp}</td>
                    <td className="px-4 py-3 text-center">
                      <button
                        onClick={() => onDelete(response.id)}
                        className="inline-flex items-center justify-center p-2 text-black/50 hover:text-red-600 hover:bg-red-50 rounded transition"
                      >
                        <Trash2 size={16} />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </Card>
    </div>
  )
}
