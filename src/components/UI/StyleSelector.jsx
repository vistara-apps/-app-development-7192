import { useState } from 'react'
import { ChevronLeft, ChevronRight, Grid, List } from 'lucide-react'
import HairstyleCard from './HairstyleCard'

export default function StyleSelector({ 
  hairstyles, 
  onStyleSelect, 
  variant = 'grid',
  savedStyles = []
}) {
  const [currentIndex, setCurrentIndex] = useState(0)
  const [viewMode, setViewMode] = useState(variant)

  const isSaved = (styleId) => savedStyles.some(s => s.id === styleId)

  if (variant === 'carousel') {
    return (
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="text-heading">Choose a Style</h3>
          <div className="flex items-center space-x-2">
            <button
              onClick={() => setCurrentIndex(Math.max(0, currentIndex - 1))}
              disabled={currentIndex === 0}
              className="p-2 rounded-full bg-gray-100 disabled:opacity-50 disabled:cursor-not-allowed hover:bg-gray-200 transition-colors"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            <span className="text-sm text-muted-foreground">
              {currentIndex + 1} of {hairstyles.length}
            </span>
            <button
              onClick={() => setCurrentIndex(Math.min(hairstyles.length - 1, currentIndex + 1))}
              disabled={currentIndex === hairstyles.length - 1}
              className="p-2 rounded-full bg-gray-100 disabled:opacity-50 disabled:cursor-not-allowed hover:bg-gray-200 transition-colors"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </div>
        
        <div className="max-w-sm mx-auto">
          <HairstyleCard
            hairstyle={hairstyles[currentIndex]}
            variant="withDetails"
            onSelect={onStyleSelect}
            isSaved={isSaved(hairstyles[currentIndex].id)}
          />
        </div>
      </div>
    )
  }

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h3 className="text-heading">Choose a Style</h3>
        <div className="flex items-center space-x-2">
          <button
            onClick={() => setViewMode('grid')}
            className={`p-2 rounded-md transition-colors ${
              viewMode === 'grid' ? 'bg-primary text-white' : 'bg-gray-100 hover:bg-gray-200'
            }`}
          >
            <Grid className="h-4 w-4" />
          </button>
          <button
            onClick={() => setViewMode('list')}
            className={`p-2 rounded-md transition-colors ${
              viewMode === 'list' ? 'bg-primary text-white' : 'bg-gray-100 hover:bg-gray-200'
            }`}
          >
            <List className="h-4 w-4" />
          </button>
        </div>
      </div>
      
      <div className={
        viewMode === 'grid' 
          ? 'grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6'
          : 'space-y-4'
      }>
        {hairstyles.map((hairstyle) => (
          <HairstyleCard
            key={hairstyle.id}
            hairstyle={hairstyle}
            variant={viewMode === 'list' ? 'withDetails' : 'withImage'}
            onSelect={onStyleSelect}
            isSaved={isSaved(hairstyle.id)}
          />
        ))}
      </div>
    </div>
  )
}