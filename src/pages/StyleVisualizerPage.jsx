import { useState } from 'react'
import { useUser } from '../contexts/UserContext'
import ImageUploader from '../components/UI/ImageUploader'
import StyleSelector from '../components/UI/StyleSelector'
import PaymentModal from '../components/Features/PaymentModal'
import Modal from '../components/UI/Modal'
import { hairstyleCategories } from '../data/hairstyles'
import { generateHairstylePreview, analyzeUserPhoto } from '../services/openaiService'
import { Sparkles, Download, Share2, Save } from 'lucide-react'

export default function StyleVisualizerPage() {
  const { addUploadedPhoto, saveHairstyle, savedHairstyles } = useUser()
  const [currentStep, setCurrentStep] = useState('upload') // upload, select, preview
  const [uploadedImage, setUploadedImage] = useState(null)
  const [selectedStyle, setSelectedStyle] = useState(null)
  const [showPaymentModal, setShowPaymentModal] = useState(false)
  const [generatedPreview, setGeneratedPreview] = useState(null)
  const [isGenerating, setIsGenerating] = useState(false)
  const [showPreviewModal, setShowPreviewModal] = useState(false)
  const [userCredits, setUserCredits] = useState(0)

  const allStyles = hairstyleCategories.flatMap(category => category.styles)

  const handleImageUpload = (imageData) => {
    if (imageData) {
      setUploadedImage(imageData)
      addUploadedPhoto({
        imageUrl: imageData.url,
        faceShape: 'unknown' // Will be analyzed later
      })
      setCurrentStep('select')
    }
  }

  const handleStyleSelect = (style) => {
    setSelectedStyle(style)
    
    // Check if user has credits
    if (userCredits > 0) {
      handleGeneratePreview(style)
    } else {
      setShowPaymentModal(true)
    }
  }

  const handlePaymentSuccess = (plan) => {
    const credits = plan === 'single' ? 1 : 10
    setUserCredits(prev => prev + credits)
    
    if (selectedStyle) {
      handleGeneratePreview(selectedStyle)
    }
  }

  const handleGeneratePreview = async (style) => {
    if (!uploadedImage || userCredits === 0) return
    
    setIsGenerating(true)
    setUserCredits(prev => prev - 1)
    
    try {
      // Analyze the user's photo first
      const analysis = await analyzeUserPhoto(uploadedImage.url)
      
      // Generate the hairstyle preview
      const preview = await generateHairstylePreview(
        uploadedImage.url,
        `${style.name}: ${style.description}`
      )
      
      if (preview.success) {
        const previewData = {
          originalImage: uploadedImage.url,
          hairstyle: style,
          generatedImage: preview.generatedImageUrl,
          description: preview.description,
          analysis: analysis.success ? analysis.analysis : null,
          timestamp: Date.now()
        }
        
        setGeneratedPreview(previewData)
        setShowPreviewModal(true)
        setCurrentStep('preview')
      } else {
        alert('Failed to generate preview. Please try again.')
        setUserCredits(prev => prev + 1) // Refund credit
      }
    } catch (error) {
      console.error('Error generating preview:', error)
      alert('Failed to generate preview. Please try again.')
      setUserCredits(prev => prev + 1) // Refund credit
    } finally {
      setIsGenerating(false)
    }
  }

  const handleSaveStyle = () => {
    if (generatedPreview) {
      saveHairstyle({
        ...generatedPreview.hairstyle,
        previewData: generatedPreview
      })
      alert('Style saved to your collection!')
    }
  }

  const resetProcess = () => {
    setCurrentStep('upload')
    setUploadedImage(null)
    setSelectedStyle(null)
    setGeneratedPreview(null)
  }

  return (
    <div className="min-h-screen py-8">
      <div className="container">
        <div className="max-w-4xl mx-auto">
          {/* Header */}
          <div className="text-center mb-8">
            <h1 className="text-display mb-4">AI Hairstyle Visualizer</h1>
            <p className="text-lg text-muted-foreground">
              Upload your photo and see how different hairstyles look on you
            </p>
            {userCredits > 0 && (
              <div className="mt-4 inline-flex items-center space-x-2 bg-green-100 text-green-800 px-4 py-2 rounded-full">
                <Sparkles className="h-4 w-4" />
                <span>{userCredits} credits remaining</span>
              </div>
            )}
          </div>

          {/* Progress Steps */}
          <div className="flex items-center justify-center mb-12">
            <div className="flex items-center space-x-4">
              <div className={`flex items-center space-x-2 ${
                currentStep === 'upload' ? 'text-primary' : 
                ['select', 'preview'].includes(currentStep) ? 'text-green-600' : 'text-muted-foreground'
              }`}>
                <div className={`w-8 h-8 rounded-full border-2 flex items-center justify-center ${
                  currentStep === 'upload' ? 'border-primary bg-primary text-white' :
                  ['select', 'preview'].includes(currentStep) ? 'border-green-600 bg-green-600 text-white' :
                  'border-border'
                }`}>
                  1
                </div>
                <span className="font-medium">Upload Photo</span>
              </div>
              
              <div className="w-12 h-px bg-border"></div>
              
              <div className={`flex items-center space-x-2 ${
                currentStep === 'select' ? 'text-primary' : 
                currentStep === 'preview' ? 'text-green-600' : 'text-muted-foreground'
              }`}>
                <div className={`w-8 h-8 rounded-full border-2 flex items-center justify-center ${
                  currentStep === 'select' ? 'border-primary bg-primary text-white' :
                  currentStep === 'preview' ? 'border-green-600 bg-green-600 text-white' :
                  'border-border'
                }`}>
                  2
                </div>
                <span className="font-medium">Select Style</span>
              </div>
              
              <div className="w-12 h-px bg-border"></div>
              
              <div className={`flex items-center space-x-2 ${
                currentStep === 'preview' ? 'text-primary' : 'text-muted-foreground'
              }`}>
                <div className={`w-8 h-8 rounded-full border-2 flex items-center justify-center ${
                  currentStep === 'preview' ? 'border-primary bg-primary text-white' : 'border-border'
                }`}>
                  3
                </div>
                <span className="font-medium">Preview Result</span>
              </div>
            </div>
          </div>

          {/* Content */}
          <div className="space-y-8">
            {currentStep === 'upload' && (
              <div className="card max-w-2xl mx-auto">
                <h2 className="text-heading mb-6 text-center">Upload Your Photo</h2>
                <ImageUploader onImageUpload={handleImageUpload} variant="dragAndDrop" />
                <div className="mt-4 text-sm text-muted-foreground text-center">
                  <p>For best results, use a clear, front-facing photo with good lighting</p>
                </div>
              </div>
            )}

            {currentStep === 'select' && uploadedImage && (
              <div className="space-y-8">
                <div className="card max-w-md mx-auto">
                  <h2 className="text-heading mb-4 text-center">Your Photo</h2>
                  <img 
                    src={uploadedImage.url} 
                    alt="Uploaded" 
                    className="w-full rounded-md"
                  />
                  <button
                    onClick={resetProcess}
                    className="w-full mt-4 btn-secondary text-sm"
                  >
                    Upload Different Photo
                  </button>
                </div>

                <div className="space-y-6">
                  {hairstyleCategories.map((category) => (
                    <div key={category.id} className="space-y-4">
                      <h3 className="text-heading">{category.name}</h3>
                      <StyleSelector
                        hairstyles={category.styles}
                        onStyleSelect={handleStyleSelect}
                        variant="grid"
                        savedStyles={savedHairstyles}
                      />
                    </div>
                  ))}
                </div>
              </div>
            )}

            {isGenerating && (
              <div className="card max-w-md mx-auto text-center">
                <div className="animate-spin mx-auto mb-4">
                  <Sparkles className="h-12 w-12 text-primary" />
                </div>
                <h3 className="text-heading mb-2">Generating Your Preview</h3>
                <p className="text-muted-foreground">
                  Our AI is creating a realistic preview of your new hairstyle...
                </p>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Payment Modal */}
      <PaymentModal
        isOpen={showPaymentModal}
        onClose={() => setShowPaymentModal(false)}
        onPaymentSuccess={handlePaymentSuccess}
        hairstyle={selectedStyle}
      />

      {/* Preview Modal */}
      <Modal
        isOpen={showPreviewModal}
        onClose={() => setShowPreviewModal(false)}
        title="Your Style Preview"
        size="large"
      >
        {generatedPreview && (
          <div className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <h4 className="font-medium mb-2">Original</h4>
                <img 
                  src={generatedPreview.originalImage} 
                  alt="Original" 
                  className="w-full rounded-md"
                />
              </div>
              <div>
                <h4 className="font-medium mb-2">With {generatedPreview.hairstyle.name}</h4>
                <img 
                  src={generatedPreview.generatedImage} 
                  alt="Preview" 
                  className="w-full rounded-md"
                />
              </div>
            </div>
            
            <div className="space-y-4">
              <div>
                <h4 className="font-medium mb-2">AI Analysis</h4>
                <p className="text-muted-foreground">{generatedPreview.description}</p>
              </div>
              
              {generatedPreview.analysis && (
                <div>
                  <h4 className="font-medium mb-2">Face Shape Analysis</h4>
                  <p className="text-muted-foreground">{generatedPreview.analysis}</p>
                </div>
              )}
            </div>
            
            <div className="flex flex-wrap gap-3">
              <button
                onClick={handleSaveStyle}
                className="btn-primary flex items-center space-x-2"
              >
                <Save className="h-4 w-4" />
                <span>Save Style</span>
              </button>
              <button className="btn-secondary flex items-center space-x-2">
                <Download className="h-4 w-4" />
                <span>Download</span>
              </button>
              <button className="btn-secondary flex items-center space-x-2">
                <Share2 className="h-4 w-4" />
                <span>Share</span>
              </button>
            </div>
          </div>
        )}
      </Modal>
    </div>
  )
}