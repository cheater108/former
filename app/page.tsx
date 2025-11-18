'use client'

import { useState, useEffect } from 'react'
import FormPage from '@/components/form-page'
import ResponsesPage from '@/components/responses-page'
import AuthModal from '@/components/auth-modal'
import { Card } from '@/components/ui/card'
import Image from 'next/image'
import logo from '@/public/fog_technologies_logo.jpg'

type FormData = {
  id: string
  name: string
  mobile: string
  email: string
  company: string
  country: string
  timestamp: string
}

export default function Home() {
  const [currentPage, setCurrentPage] = useState<'form' | 'responses'>('form')
  const [isAuthenticated, setIsAuthenticated] = useState(false)
  const [showAuthModal, setShowAuthModal] = useState(false)
  const [responses, setResponses] = useState<FormData[]>([])
  const [isLoading, setIsLoading] = useState(true)

  // Load data from localStorage on mount
  useEffect(() => {
    const storedResponses = localStorage.getItem('formResponses')
    if (storedResponses) {
      try {
        setResponses(JSON.parse(storedResponses))
      } catch (error) {
        console.error('Error loading responses:', error)
      }
    }
    setIsLoading(false)
  }, [])

  const handleFormSubmit = (formData: Omit<FormData, 'id' | 'timestamp'>) => {
    const newResponse: FormData = {
      ...formData,
      id: Date.now().toString(),
      timestamp: new Date().toLocaleString(),
    }

    const updatedResponses = [...responses, newResponse]
    setResponses(updatedResponses)
    localStorage.setItem('formResponses', JSON.stringify(updatedResponses))
  }

  const handleDelete = (id: string) => {
    const updatedResponses = responses.filter((r) => r.id !== id)
    setResponses(updatedResponses)
    localStorage.setItem('formResponses', JSON.stringify(updatedResponses))
  }

  const handleViewResponses = () => {
    setShowAuthModal(true)
  }

  const handleAuthenticate = () => {
    setIsAuthenticated(true)
    setShowAuthModal(false)
    setCurrentPage('responses')
  }

  const handleLogout = () => {
    setIsAuthenticated(false)
    setCurrentPage('form')
  }

  if (isLoading) {
    return (
      <div className="min-h-screen bg-white flex items-center justify-center">
        <div className="text-black">Loading...</div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-white">
      {/* Header with Logo */}
      <div className="border-b border-black/10">
        <div className="max-w-4xl mx-auto px-4 py-6">
          <div className="h-12 bg-black/5 rounded-lg flex items-center justify-center gap-2">
            <Image src={logo} alt="FOG Logo" width={30} height={30} />
            <span className="text-sm font-semibold text-black/40">FOG Survey</span>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-4xl mx-auto px-4 py-8">
        {currentPage === 'form' && (
          <FormPage onSubmit={handleFormSubmit} onViewResponses={handleViewResponses} />
        )}
        {currentPage === 'responses' && isAuthenticated && (
          <ResponsesPage
            responses={responses}
            onDelete={handleDelete}
            onLogout={handleLogout}
            onBackToForm={() => setCurrentPage('form')}
          />
        )}
      </div>

      {showAuthModal && <AuthModal onAuthenticate={handleAuthenticate} onCancel={() => setShowAuthModal(false)} />}
    </div>
  )
}
