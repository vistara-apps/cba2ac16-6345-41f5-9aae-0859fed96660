'use client'

import { useState, useRef } from 'react'
import { Upload, X, Plus } from 'lucide-react'
import { cn } from '../lib/design-system'
import { ArtworkUploadForm } from '../lib/types'

export function ArtworkUpload() {
  const [form, setForm] = useState<ArtworkUploadForm>({
    title: '',
    description: '',
    tags: [],
    file: null as any,
  })
  const [preview, setPreview] = useState<string | null>(null)
  const [tagInput, setTagInput] = useState('')
  const fileInputRef = useRef<HTMLInputElement>(null)

  const handleFileSelect = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0]
    if (file) {
      setForm({ ...form, file })
      const reader = new FileReader()
      reader.onload = (e) => {
        setPreview(e.target?.result as string)
      }
      reader.readAsDataURL(file)
    }
  }

  const handleAddTag = () => {
    if (tagInput.trim() && !form.tags.includes(tagInput.trim())) {
      setForm({
        ...form,
        tags: [...form.tags, tagInput.trim()]
      })
      setTagInput('')
    }
  }

  const handleRemoveTag = (tagToRemove: string) => {
    setForm({
      ...form,
      tags: form.tags.filter(tag => tag !== tagToRemove)
    })
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    if (!form.file) {
      alert('Please select a file to upload')
      return
    }

    try {
      const formData = new FormData()
      formData.append('file', form.file)
      formData.append('title', form.title || '')
      formData.append('description', form.description || '')
      formData.append('tags', form.tags.join(','))

      const response = await fetch('/api/frame/upload', {
        method: 'POST',
        body: formData,
      })

      const result = await response.json()

      if (result.success) {
        alert('Artwork uploaded successfully!')
        // Reset form
        setForm({
          title: '',
          description: '',
          tags: [],
          file: null as any,
        })
        setPreview(null)
        setTagInput('')
      } else {
        alert('Upload failed: ' + result.error)
      }
    } catch (error) {
      console.error('Upload error:', error)
      alert('Upload failed. Please try again.')
    }
  }

  return (
    <div className="space-y-lg">
      <div className="text-center">
        <h2 className="text-heading text-text mb-sm">Upload Your Artwork</h2>
        <p className="text-body text-muted">
          Share your creative work to get AI-powered feedback and protection against infringement
        </p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-lg">
        {/* File Upload */}
        <div className="space-y-md">
          <label className="block text-body font-medium text-text">
            Artwork Image *
          </label>
          <div
            className={cn(
              'border-2 border-dashed rounded-lg p-xl text-center cursor-pointer transition-colors',
              preview ? 'border-primary bg-primary/5' : 'border-muted hover:border-primary/50'
            )}
            onClick={() => fileInputRef.current?.click()}
          >
            {preview ? (
              <div className="space-y-md">
                <img
                  src={preview}
                  alt="Preview"
                  className="max-w-full max-h-64 mx-auto rounded-md object-contain"
                />
                <p className="text-caption text-muted">Click to change image</p>
              </div>
            ) : (
              <div className="space-y-md">
                <Upload className="w-12 h-12 text-muted mx-auto" />
                <div>
                  <p className="text-body font-medium text-text">Click to upload your artwork</p>
                  <p className="text-caption text-muted">PNG, JPG, GIF up to 10MB</p>
                </div>
              </div>
            )}
          </div>
          <input
            ref={fileInputRef}
            type="file"
            accept="image/*"
            onChange={handleFileSelect}
            className="hidden"
          />
        </div>

        {/* Title */}
        <div className="space-y-sm">
          <label htmlFor="title" className="block text-body font-medium text-text">
            Title *
          </label>
          <input
            id="title"
            type="text"
            value={form.title}
            onChange={(e) => setForm({ ...form, title: e.target.value })}
            className="input"
            placeholder="Enter artwork title"
            required
          />
        </div>

        {/* Description */}
        <div className="space-y-sm">
          <label htmlFor="description" className="block text-body font-medium text-text">
            Description
          </label>
          <textarea
            id="description"
            value={form.description}
            onChange={(e) => setForm({ ...form, description: e.target.value })}
            className="input min-h-24 resize-none"
            placeholder="Describe your artwork (optional)"
            rows={3}
          />
        </div>

        {/* Tags */}
        <div className="space-y-sm">
          <label className="block text-body font-medium text-text">
            Tags
          </label>
          <div className="flex space-x-sm">
            <input
              type="text"
              value={tagInput}
              onChange={(e) => setTagInput(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && (e.preventDefault(), handleAddTag())}
              className="input flex-1"
              placeholder="Add tags (press Enter)"
            />
            <button
              type="button"
              onClick={handleAddTag}
              className="btn-primary px-md py-sm"
            >
              <Plus className="w-4 h-4" />
            </button>
          </div>
          {form.tags.length > 0 && (
            <div className="flex flex-wrap gap-sm mt-sm">
              {form.tags.map((tag) => (
                <span
                  key={tag}
                  className="inline-flex items-center space-x-sm bg-primary/10 text-primary px-sm py-xs rounded-md text-caption"
                >
                  <span>{tag}</span>
                  <button
                    type="button"
                    onClick={() => handleRemoveTag(tag)}
                    className="hover:text-primary/80"
                  >
                    <X className="w-3 h-3" />
                  </button>
                </span>
              ))}
            </div>
          )}
        </div>

        {/* Submit Button */}
        <div className="pt-md">
          <button
            type="submit"
            disabled={!form.file || !form.title.trim()}
            className="btn-primary w-full disabled:opacity-50 disabled:cursor-not-allowed"
          >
            Upload Artwork
          </button>
        </div>
      </form>
    </div>
  )
}
