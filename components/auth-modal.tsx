'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Card } from '@/components/ui/card'
import { Lock } from 'lucide-react'

interface AuthModalProps {
  onAuthenticate: () => void
  onCancel: () => void
}

export default function AuthModal({ onAuthenticate, onCancel }: AuthModalProps) {
  const [credentials, setCredentials] = useState({ id: '', password: '' })
  const [error, setError] = useState('')

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault()

    if (credentials.id === 'admin' && credentials.password === 'fogadmin') {
      setError('')
      setCredentials({ id: '', password: '' })
      onAuthenticate()
    } else {
      setError('Invalid ID or password')
    }
  }

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50" onClick={() => onCancel()}>
      <Card className="border border-black/10 bg-white p-6 max-w-sm w-full" onClick={(e) => e.stopPropagation()}>
        <div className="flex items-center gap-2 mb-6">
          <Lock size={20} className="text-black" />
          <h1 className="text-xl font-bold text-black">Authentication Required</h1>
        </div>

        <form onSubmit={handleLogin} className="space-y-4">
          <div className="space-y-2">
            <label className="block text-sm font-semibold text-black">ID</label>
            <Input
              type="text"
              placeholder="Enter ID"
              value={credentials.id}
              onChange={(e) => {
                setCredentials((prev) => ({ ...prev, id: e.target.value }))
                setError('')
              }}
              className="border border-black/20 bg-white text-black"
              autoFocus
            />
          </div>

          <div className="space-y-2">
            <label className="block text-sm font-semibold text-black">Password</label>
            <Input
              type="password"
              placeholder="Enter password"
              value={credentials.password}
              onChange={(e) => {
                setCredentials((prev) => ({ ...prev, password: e.target.value }))
                setError('')
              }}
              className="border border-black/20 bg-white text-black"
            />
          </div>

          {error && <p className="text-xs text-red-600 font-medium">{error}</p>}

          <Button
            type="submit"
            className="w-full bg-black text-white hover:bg-black/80 font-semibold"
          >
            Login
          </Button>
        </form>
      </Card>
    </div>
  )
}
