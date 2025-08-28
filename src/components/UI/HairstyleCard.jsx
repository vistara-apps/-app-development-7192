import { Heart, Info } from 'lucide-react'

export default function HairstyleCard({ 
  hairstyle, 
  variant = 'withImage', 
  onSelect, 
  onSave, 
  isSaved = false 
}) {
  return (
    <div className="card hover:shadow-lg transition-shadow cursor-pointer group">
      {variant === 'withImage' && (
        <div className="aspect-square mb-4 overflow-hidden rounded-md">
          <img 
            src={hairstyle.previewImageUrl} 
            alt={hairstyle.name}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-200"
          />
        </div>
      )}
      
      <div className="space-y-3">
        <div className="flex items-start justify-between">
          <h3 className="text-heading">{hairstyle.name}</h3>
          <button
            onClick={(e) => {
              e.stopPropagation()
              onSave?.(hairstyle)
            }}
            className={`p-1 rounded-full transition-colors ${
              isSaved 
                ? 'text-red-500 hover:text-red-600' 
                : 'text-gray-400 hover:text-red-500'
            }`}
          >
            <Heart className={`h-5 w-5 ${isSaved ? 'fill-current' : ''}`} />
          </button>
        </div>
        
        <p className="text-sm text-muted-foreground">{hairstyle.description}</p>
        
        {variant === 'withDetails' && hairstyle.maintenance && (
          <div className="space-y-2 pt-2 border-t border-border">
            <div className="flex items-center justify-between text-sm">
              <span className="text-muted-foreground">Maintenance:</span>
              <span className="font-medium">{hairstyle.maintenance.difficulty}</span>
            </div>
            <div className="flex items-center justify-between text-sm">
              <span className="text-muted-foreground">Touch-up:</span>
              <span className="font-medium">{hairstyle.maintenance.frequency}</span>
            </div>
          </div>
        )}
        
        <div className="flex flex-wrap gap-1">
          {hairstyle.tags.map((tag) => (
            <span 
              key={tag}
              className="px-2 py-1 bg-primary/10 text-primary text-xs rounded-full"
            >
              {tag}
            </span>
          ))}
        </div>
        
        <button
          onClick={() => onSelect?.(hairstyle)}
          className="w-full btn-primary text-sm"
        >
          Try This Style ($0.25)
        </button>
      </div>
    </div>
  )
}