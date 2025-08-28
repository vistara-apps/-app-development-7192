import { useState } from 'react'
import { usePaymentContext } from '../../hooks/usePaymentContext'
import Modal from '../UI/Modal'
import { CreditCard, Package, Sparkles } from 'lucide-react'

export default function PaymentModal({ 
  isOpen, 
  onClose, 
  onPaymentSuccess, 
  hairstyle,
  pricing = { single: '$0.25', bundle: '$2.00' }
}) {
  const [selectedPlan, setSelectedPlan] = useState('single')
  const [isProcessing, setIsProcessing] = useState(false)
  const { createSession } = usePaymentContext()

  const handlePayment = async () => {
    setIsProcessing(true)
    try {
      const amount = selectedPlan === 'single' ? pricing.single : pricing.bundle
      await createSession(amount)
      onPaymentSuccess(selectedPlan)
      onClose()
    } catch (error) {
      console.error('Payment failed:', error)
      alert('Payment failed. Please try again.')
    } finally {
      setIsProcessing(false)
    }
  }

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title="Choose Your Plan"
      variant="payment"
      size="medium"
    >
      <div className="space-y-6">
        <div className="text-center">
          <h3 className="text-lg font-semibold">Try "{hairstyle?.name}"</h3>
          <p className="text-muted-foreground mt-1">Select your payment option</p>
        </div>

        <div className="space-y-3">
          <div 
            className={`border rounded-lg p-4 cursor-pointer transition-colors ${
              selectedPlan === 'single' 
                ? 'border-primary bg-primary/5' 
                : 'border-border hover:border-border'
            }`}
            onClick={() => setSelectedPlan('single')}
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <div className={`p-2 rounded-full ${
                  selectedPlan === 'single' ? 'bg-primary text-white' : 'bg-gray-100'
                }`}>
                  <Sparkles className="h-4 w-4" />
                </div>
                <div>
                  <h4 className="font-medium">Single Preview</h4>
                  <p className="text-sm text-muted-foreground">Try one hairstyle</p>
                </div>
              </div>
              <div className="text-right">
                <p className="font-bold text-lg">{pricing.single}</p>
                <p className="text-xs text-muted-foreground">per style</p>
              </div>
            </div>
          </div>

          <div 
            className={`border rounded-lg p-4 cursor-pointer transition-colors ${
              selectedPlan === 'bundle' 
                ? 'border-primary bg-primary/5' 
                : 'border-border hover:border-border'
            }`}
            onClick={() => setSelectedPlan('bundle')}
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <div className={`p-2 rounded-full ${
                  selectedPlan === 'bundle' ? 'bg-primary text-white' : 'bg-gray-100'
                }`}>
                  <Package className="h-4 w-4" />
                </div>
                <div>
                  <h4 className="font-medium">Style Bundle</h4>
                  <p className="text-sm text-muted-foreground">10 style previews</p>
                </div>
              </div>
              <div className="text-right">
                <p className="font-bold text-lg">{pricing.bundle}</p>
                <p className="text-xs text-muted-foreground">$0.20 per style</p>
                <span className="inline-block bg-green-100 text-green-800 text-xs px-2 py-1 rounded-full mt-1">
                  Save 20%
                </span>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t pt-4">
          <button
            onClick={handlePayment}
            disabled={isProcessing}
            className="w-full btn-primary flex items-center justify-center space-x-2 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <CreditCard className="h-4 w-4" />
            <span>
              {isProcessing 
                ? 'Processing...' 
                : `Pay ${selectedPlan === 'single' ? pricing.single : pricing.bundle}`
              }
            </span>
          </button>
        </div>

        <div className="text-center text-xs text-muted-foreground">
          <p>Secure payment powered by blockchain technology</p>
          <p>Connect your wallet to complete the transaction</p>
        </div>
      </div>
    </Modal>
  )
}