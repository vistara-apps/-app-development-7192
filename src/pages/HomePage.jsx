import { Link } from 'react-router-dom'
import { Sparkles, Camera, Palette, Heart, Star, ArrowRight } from 'lucide-react'

export default function HomePage() {
  const features = [
    {
      icon: Camera,
      title: 'Upload Your Photo',
      description: 'Simply upload a clear photo of yourself to get started'
    },
    {
      icon: Palette,
      title: 'Choose Your Style',
      description: 'Browse our curated collection of trending hairstyles'
    },
    {
      icon: Sparkles,
      title: 'AI Visualization',
      description: 'See realistic previews with advanced AI technology'
    },
    {
      icon: Heart,
      title: 'Save & Share',
      description: 'Save your favorites and get maintenance tips'
    }
  ]

  const testimonials = [
    {
      name: 'Sarah M.',
      text: 'Finally found the perfect bob! The preview was so accurate.',
      rating: 5
    },
    {
      name: 'Jessica L.',
      text: 'Saved me from a hair disaster. The pixie cut looked amazing virtually.',
      rating: 5
    },
    {
      name: 'Maria R.',
      text: 'Love how I can try different styles before committing. So helpful!',
      rating: 5
    }
  ]

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="container py-20 text-center">
        <div className="max-w-4xl mx-auto space-y-8">
          <h1 className="text-display text-foreground leading-tight">
            Visualize your next hairstyle, 
            <span className="text-primary"> instantly</span>
          </h1>
          
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed">
            Skip the guesswork and see exactly how you'll look with any hairstyle before 
            you step foot in a salon. Powered by advanced AI technology.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Link to="/visualizer" className="btn-primary text-lg px-8 py-4 inline-flex items-center space-x-2">
              <Sparkles className="h-5 w-5" />
              <span>Try It Free</span>
            </Link>
            <Link to="/dashboard" className="text-primary hover:text-primary/80 font-medium inline-flex items-center space-x-1">
              <span>View Examples</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="bg-surface py-20">
        <div className="container">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-foreground mb-4">How It Works</h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              Get realistic hairstyle previews in just a few simple steps
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <div key={index} className="text-center space-y-4">
                <div className="inline-flex p-4 bg-primary/10 rounded-lg">
                  <feature.icon className="h-8 w-8 text-primary" />
                </div>
                <h3 className="text-heading">{feature.title}</h3>
                <p className="text-muted-foreground">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section className="container py-20">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-bold text-foreground mb-4">Simple, Affordable Pricing</h2>
          <p className="text-muted-foreground text-lg">
            Try styles risk-free with our micro-transaction model
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-2xl mx-auto">
          <div className="card text-center">
            <Sparkles className="h-12 w-12 text-primary mx-auto mb-4" />
            <h3 className="text-heading mb-2">Single Preview</h3>
            <div className="text-3xl font-bold text-primary mb-4">$0.25</div>
            <p className="text-muted-foreground mb-6">Perfect for trying one specific style</p>
            <Link to="/visualizer" className="btn-primary w-full">Get Started</Link>
          </div>
          
          <div className="card text-center border-2 border-primary relative">
            <div className="absolute -top-3 left-1/2 transform -translate-x-1/2">
              <span className="bg-primary text-white px-4 py-1 rounded-full text-sm font-medium">
                Best Value
              </span>
            </div>
            <Palette className="h-12 w-12 text-primary mx-auto mb-4" />
            <h3 className="text-heading mb-2">Style Bundle</h3>
            <div className="text-3xl font-bold text-primary mb-4">$2.00</div>
            <p className="text-muted-foreground mb-6">10 style previews - Save 20%</p>
            <Link to="/visualizer" className="btn-primary w-full">Get Started</Link>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="bg-surface py-20">
        <div className="container">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-foreground mb-4">What Our Users Say</h2>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <div key={index} className="card text-center">
                <div className="flex justify-center mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="h-5 w-5 text-yellow-400 fill-current" />
                  ))}
                </div>
                <p className="text-muted-foreground mb-4 italic">"{testimonial.text}"</p>
                <p className="font-medium text-foreground">{testimonial.name}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="container py-20 text-center">
        <div className="card max-w-2xl mx-auto bg-gradient-to-r from-primary/10 to-secondary/10">
          <h2 className="text-3xl font-bold text-foreground mb-4">
            Ready to Find Your Perfect Style?
          </h2>
          <p className="text-muted-foreground text-lg mb-8">
            Join thousands of users who've found their perfect hairstyle with StyleSnap AI
          </p>
          <Link to="/visualizer" className="btn-primary text-lg px-8 py-4 inline-flex items-center space-x-2">
            <Sparkles className="h-5 w-5" />
            <span>Start Visualizing</span>
          </Link>
        </div>
      </section>
    </div>
  )
}