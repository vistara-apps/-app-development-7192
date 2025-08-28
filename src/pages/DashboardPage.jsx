import { useUser } from '../contexts/UserContext'
import { useState } from 'react'
import { Heart, Calendar, Camera, Scissors, Trash2, ExternalLink } from 'lucide-react'
import Modal from '../components/UI/Modal'

export default function DashboardPage() {
  const { savedHairstyles, uploadedPhotos } = useUser()
  const [selectedStyle, setSelectedStyle] = useState(null)
  const [showStyleModal, setShowStyleModal] = useState(false)

  const handleStyleClick = (style) => {
    setSelectedStyle(style)
    setShowStyleModal(true)
  }

  const formatDate = (timestamp) => {
    return new Date(timestamp).toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric'
    })
  }

  return (
    <div className="min-h-screen py-8">
      <div className="container">
        <div className="max-w-6xl mx-auto">
          {/* Header */}
          <div className="mb-8">
            <h1 className="text-display mb-4">My Style Collection</h1>
            <p className="text-lg text-muted-foreground">
              Manage your saved hairstyles and uploaded photos
            </p>
          </div>

          {/* Stats Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
            <div className="card text-center">
              <Heart className="h-8 w-8 text-red-500 mx-auto mb-2" />
              <h3 className="text-2xl font-bold text-foreground">{savedHairstyles.length}</h3>
              <p className="text-muted-foreground">Saved Styles</p>
            </div>
            <div className="card text-center">
              <Camera className="h-8 w-8 text-blue-500 mx-auto mb-2" />
              <h3 className="text-2xl font-bold text-foreground">{uploadedPhotos.length}</h3>
              <p className="text-muted-foreground">Uploaded Photos</p>
            </div>
            <div className="card text-center">
              <Scissors className="h-8 w-8 text-primary mx-auto mb-2" />
              <h3 className="text-2xl font-bold text-foreground">
                {savedHairstyles.filter(s => s.previewData).length}
              </h3>
              <p className="text-muted-foreground">AI Previews</p>
            </div>
          </div>

          {/* Saved Hairstyles */}
          <div className="mb-12">
            <h2 className="text-heading mb-6">Saved Hairstyles</h2>
            {savedHairstyles.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {savedHairstyles.map((style) => (
                  <div 
                    key={style.id} 
                    className="card cursor-pointer hover:shadow-lg transition-shadow group"
                    onClick={() => handleStyleClick(style)}
                  >
                    <div className="aspect-square mb-4 overflow-hidden rounded-md">
                      <img 
                        src={style.previewImageUrl} 
                        alt={style.name}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-200"
                      />
                    </div>
                    
                    <div className="space-y-3">
                      <h3 className="text-heading">{style.name}</h3>
                      <p className="text-sm text-muted-foreground line-clamp-2">{style.description}</p>
                      
                      <div className="flex flex-wrap gap-1">
                        {style.tags.map((tag) => (
                          <span 
                            key={tag}
                            className="px-2 py-1 bg-primary/10 text-primary text-xs rounded-full"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                      
                      {style.previewData && (
                        <div className="bg-green-50 border border-green-200 rounded-md p-3">
                          <div className="flex items-center space-x-2 text-green-700">
                            <Scissors className="h-4 w-4" />
                            <span className="text-sm font-medium">AI Preview Available</span>
                          </div>
                        </div>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="card text-center py-12">
                <Heart className="h-16 w-16 text-gray-300 mx-auto mb-4" />
                <h3 className="text-heading mb-2">No Saved Styles Yet</h3>
                <p className="text-muted-foreground mb-6">
                  Start exploring hairstyles to build your collection
                </p>
                <a href="/visualizer" className="btn-primary">
                  Explore Styles
                </a>
              </div>
            )}
          </div>

          {/* Uploaded Photos */}
          <div>
            <h2 className="text-heading mb-6">My Photos</h2>
            {uploadedPhotos.length > 0 ? (
              <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4">
                {uploadedPhotos.map((photo) => (
                  <div key={photo.id} className="relative group">
                    <img 
                      src={photo.imageUrl} 
                      alt="Uploaded"
                      className="w-full aspect-square object-cover rounded-md"
                    />
                    <div className="absolute inset-0 bg-black/0 group-hover:bg-black/50 transition-colors rounded-md">
                      <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                        <button className="p-2 bg-red-500 text-white rounded-full hover:bg-red-600 transition-colors">
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>
                    </div>
                    <div className="absolute bottom-2 left-2 right-2">
                      <div className="bg-black/50 text-white text-xs px-2 py-1 rounded">
                        {formatDate(photo.timestamp)}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="card text-center py-12">
                <Camera className="h-16 w-16 text-gray-300 mx-auto mb-4" />
                <h3 className="text-heading mb-2">No Photos Uploaded</h3>
                <p className="text-muted-foreground mb-6">
                  Upload photos to start visualizing hairstyles
                </p>
                <a href="/visualizer" className="btn-primary">
                  Upload Photo
                </a>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Style Detail Modal */}
      <Modal
        isOpen={showStyleModal}
        onClose={() => setShowStyleModal(false)}
        title={selectedStyle?.name || ''}
        size="large"
      >
        {selectedStyle && (
          <div className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <img 
                  src={selectedStyle.previewImageUrl} 
                  alt={selectedStyle.name}
                  className="w-full rounded-md"
                />
              </div>
              
              <div className="space-y-4">
                <div>
                  <h4 className="font-medium mb-2">Description</h4>
                  <p className="text-muted-foreground">{selectedStyle.description}</p>
                </div>
                
                {selectedStyle.maintenance && (
                  <div>
                    <h4 className="font-medium mb-2">Maintenance</h4>
                    <div className="space-y-2 text-sm">
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Difficulty:</span>
                        <span>{selectedStyle.maintenance.difficulty}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Touch-up:</span>
                        <span>{selectedStyle.maintenance.frequency}</span>
                      </div>
                    </div>
                  </div>
                )}
                
                {selectedStyle.maintenance?.products && (
                  <div>
                    <h4 className="font-medium mb-2">Recommended Products</h4>
                    <ul className="space-y-1 text-sm text-muted-foreground">
                      {selectedStyle.maintenance.products.map((product, index) => (
                        <li key={index} className="flex items-center space-x-2">
                          <span>•</span>
                          <span>{product}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
                
                <div className="flex flex-wrap gap-2">
                  {selectedStyle.tags.map((tag) => (
                    <span 
                      key={tag}
                      className="px-3 py-1 bg-primary/10 text-primary text-sm rounded-full"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>
            
            {selectedStyle.previewData && (
              <div className="border-t pt-6">
                <h4 className="font-medium mb-4">Your AI Preview</h4>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <h5 className="text-sm font-medium mb-2">Original</h5>
                    <img 
                      src={selectedStyle.previewData.originalImage} 
                      alt="Original"
                      className="w-full rounded-md"
                    />
                  </div>
                  <div>
                    <h5 className="text-sm font-medium mb-2">With Style</h5>
                    <img 
                      src={selectedStyle.previewData.generatedImage} 
                      alt="Preview"
                      className="w-full rounded-md"
                    />
                  </div>
                </div>
                
                {selectedStyle.previewData.description && (
                  <div className="mt-4">
                    <h5 className="text-sm font-medium mb-2">AI Analysis</h5>
                    <p className="text-sm text-muted-foreground">{selectedStyle.previewData.description}</p>
                  </div>
                )}
              </div>
            )}
            
            <div className="flex gap-3 pt-4 border-t">
              <a 
                href="/visualizer" 
                className="btn-primary flex items-center space-x-2"
              >
                <Scissors className="h-4 w-4" />
                <span>Try Again</span>
              </a>
              <button className="btn-secondary flex items-center space-x-2">
                <ExternalLink className="h-4 w-4" />
                <span>Find Salons</span>
              </button>
            </div>
          </div>
        )}
      </Modal>
    </div>
  )
}