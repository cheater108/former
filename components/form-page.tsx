'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Card } from '@/components/ui/card'
import { AlertCircle } from 'lucide-react'

type FormData = {
  name: string
  mobile: string
  email: string
  company: string
  country: string
}

interface FormPageProps {
  onSubmit: (data: FormData) => void
  onViewResponses: () => void
}

export default function FormPage({ onSubmit, onViewResponses }: FormPageProps) {
  const [formData, setFormData] = useState<FormData>({
    name: '',
    mobile: '',
    email: '',
    company: '',
    country: '',
  })

  const [errors, setErrors] = useState<Partial<FormData>>({})
  const [submitted, setSubmitted] = useState(false)

  const validateForm = () => {
    const newErrors: Partial<FormData> = {}

    if (!formData.name.trim()) newErrors.name = 'Name is required'
    if (!formData.mobile.trim()) {
      newErrors.mobile = 'Mobile number is required'
    } else if (!/^\d{10,}$/.test(formData.mobile.replace(/\D/g, ''))) {
      newErrors.mobile = 'Mobile number must have at least 10 digits'
    }
    if (!formData.email.trim()) {
      newErrors.email = 'Email is required'
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = 'Invalid email format'
    }
    if (!formData.company.trim()) newErrors.company = 'Company/Brand name is required'
    if (!formData.country.trim()) newErrors.country = 'Country is required'

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()

    if (validateForm()) {
      onSubmit(formData)
      setFormData({
        name: '',
        mobile: '',
        email: '',
        company: '',
        country: '',
      })
      setSubmitted(true)
      setTimeout(() => setSubmitted(false), 3000)
    }
  }

  const handleChange = (field: keyof FormData, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }))
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }))
    }
  }

  return (
    <div className="space-y-6">
      {/* Tabs */}
      <div className="flex gap-2 border-b border-black/10">
        <button className="px-4 py-2 border-b-2 border-black font-semibold text-sm">
          Form
        </button>
        <button
          onClick={onViewResponses}
          className="px-4 py-2 text-black/50 font-semibold text-sm hover:text-black"
        >
          View Responses
        </button>
      </div>

      {/* Form Card */}
      <Card className="border border-black/10 bg-white p-6">
        <h1 className="text-2xl font-bold text-black mb-6">Contact Information</h1>

        {submitted && (
          <div className="mb-6 p-3 bg-black/5 border border-black/10 rounded-md text-sm text-black">
            ✓ Response submitted successfully
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          {/* Name */}
          <div className="space-y-2">
            <label className="block text-sm font-semibold text-black">Name</label>
            <Input
              type="text"
              placeholder="Enter your full name"
              value={formData.name}
              onChange={(e) => handleChange('name', e.target.value)}
              className="border border-black/20 bg-white text-black placeholder:text-black/40"
            />
            {errors.name && <p className="text-xs text-red-600 flex items-center gap-1"><AlertCircle size={14} /> {errors.name}</p>}
          </div>

          {/* Mobile */}
          <div className="space-y-2">
            <label className="block text-sm font-semibold text-black">Mobile Number</label>
            <Input
              type="tel"
              placeholder="Enter your mobile number"
              value={formData.mobile}
              onChange={(e) => handleChange('mobile', e.target.value)}
              className="border border-black/20 bg-white text-black placeholder:text-black/40"
            />
            {errors.mobile && <p className="text-xs text-red-600 flex items-center gap-1"><AlertCircle size={14} /> {errors.mobile}</p>}
          </div>

          {/* Email */}
          <div className="space-y-2">
            <label className="block text-sm font-semibold text-black">Email Address</label>
            <Input
              type="email"
              placeholder="Enter your email"
              value={formData.email}
              onChange={(e) => handleChange('email', e.target.value)}
              className="border border-black/20 bg-white text-black placeholder:text-black/40"
            />
            {errors.email && <p className="text-xs text-red-600 flex items-center gap-1"><AlertCircle size={14} /> {errors.email}</p>}
          </div>

          {/* Company */}
          <div className="space-y-2">
            <label className="block text-sm font-semibold text-black">Company/Brand Name</label>
            <Input
              type="text"
              placeholder="Enter company or brand name"
              value={formData.company}
              onChange={(e) => handleChange('company', e.target.value)}
              className="border border-black/20 bg-white text-black placeholder:text-black/40"
            />
            {errors.company && <p className="text-xs text-red-600 flex items-center gap-1"><AlertCircle size={14} /> {errors.company}</p>}
          </div>

          {/* Country */}
          <div className="space-y-2">
            <label className="block text-sm font-semibold text-black">Country</label>
            <Input
              type="text"
              placeholder="Enter your country"
              value={formData.country}
              onChange={(e) => handleChange('country', e.target.value)}
              className="border border-black/20 bg-white text-black placeholder:text-black/40"
            />
            {errors.country && <p className="text-xs text-red-600 flex items-center gap-1"><AlertCircle size={14} /> {errors.country}</p>}
          </div>

          <Button
            type="submit"
            className="w-full bg-black text-white hover:bg-black/80 font-semibold"
          >
            Submit
          </Button>
        </form>
      </Card>
    </div>
  )
}
