import { useState, useRef } from 'react'
import { Upload, Camera, X } from 'lucide-react'

export default function ImageUploader({ onImageUpload, variant = 'default' }) {
  const [dragOver, setDragOver] = useState(false)
  const [preview, setPreview] = useState(null)
  const fileInputRef = useRef(null)

  const handleDragOver = (e) => {
    e.preventDefault()
    setDragOver(true)
  }

  const handleDragLeave = (e) => {
    e.preventDefault()
    setDragOver(false)
  }

  const handleDrop = (e) => {
    e.preventDefault()
    setDragOver(false)
    const files = Array.from(e.dataTransfer.files)
    handleFiles(files)
  }

  const handleFileSelect = (e) => {
    const files = Array.from(e.target.files)
    handleFiles(files)
  }

  const handleFiles = (files) => {
    const file = files[0]
    if (file && file.type.startsWith('image/')) {
      const reader = new FileReader()
      reader.onload = (e) => {
        const imageUrl = e.target.result
        setPreview(imageUrl)
        onImageUpload({ file, url: imageUrl })
      }
      reader.readAsDataURL(file)
    }
  }

  const clearImage = () => {
    setPreview(null)
    onImageUpload(null)
    if (fileInputRef.current) {
      fileInputRef.current.value = ''
    }
  }

  if (preview) {
    return (
      <div className="relative">
        <img 
          src={preview} 
          alt="Preview" 
          className="w-full h-64 object-cover rounded-md"
        />
        <button
          onClick={clearImage}
          className="absolute top-2 right-2 bg-red-500 text-white p-1 rounded-full hover:bg-red-600 transition-colors"
        >
          <X className="h-4 w-4" />
        </button>
      </div>
    )
  }

  return (
    <div
      className={`border-2 border-dashed rounded-md p-8 text-center transition-colors ${
        dragOver 
          ? 'border-primary bg-primary/5' 
          : 'border-border hover:border-gray-400'
      }`}
      onDragOver={handleDragOver}
      onDragLeave={handleDragLeave}
      onDrop={handleDrop}
    >
      <input
        ref={fileInputRef}
        type="file"
        accept="image/*"
        onChange={handleFileSelect}
        className="hidden"
      />
      
      <div className="space-y-4">
        <div className="flex justify-center">
          {variant === 'dragAndDrop' ? (
            <Upload className="h-12 w-12 text-gray-400" />
          ) : (
            <Camera className="h-12 w-12 text-gray-400" />
          )}
        </div>
        
        <div>
          <p className="text-lg font-medium text-gray-700">
            {variant === 'dragAndDrop' ? 'Drop your photo here' : 'Upload your photo'}
          </p>
          <p className="text-sm text-muted-foreground mt-1">
            Or click to browse your files
          </p>
        </div>
        
        <button
          type="button"
          onClick={() => fileInputRef.current?.click()}
          className="btn-primary inline-flex items-center space-x-2"
        >
          <Upload className="h-4 w-4" />
          <span>Choose Photo</span>
        </button>
      </div>
    </div>
  )
}