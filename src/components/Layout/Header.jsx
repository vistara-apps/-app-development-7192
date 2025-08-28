import { Link, useLocation } from 'react-router-dom'
import { ConnectButton } from '@rainbow-me/rainbowkit'
import { Scissors, User, Home } from 'lucide-react'

export default function Header() {
  const location = useLocation()

  const isActive = (path) => location.pathname === path

  return (
    <header className="bg-surface shadow-card border-b border-border">
      <div className="container">
        <div className="flex items-center justify-between h-16">
          <Link to="/" className="flex items-center space-x-2">
            <Scissors className="h-8 w-8 text-primary" />
            <span className="text-heading font-bold text-primary">StyleSnap AI</span>
          </Link>

          <nav className="hidden md:flex items-center space-x-6">
            <Link 
              to="/" 
              className={`flex items-center space-x-1 px-3 py-2 rounded-md transition-colors ${
                isActive('/') ? 'bg-primary/10 text-primary' : 'text-foreground hover:text-primary'
              }`}
            >
              <Home className="h-4 w-4" />
              <span>Home</span>
            </Link>
            <Link 
              to="/visualizer" 
              className={`flex items-center space-x-1 px-3 py-2 rounded-md transition-colors ${
                isActive('/visualizer') ? 'bg-primary/10 text-primary' : 'text-foreground hover:text-primary'
              }`}
            >
              <Scissors className="h-4 w-4" />
              <span>Try Styles</span>
            </Link>
            <Link 
              to="/dashboard" 
              className={`flex items-center space-x-1 px-3 py-2 rounded-md transition-colors ${
                isActive('/dashboard') ? 'bg-primary/10 text-primary' : 'text-foreground hover:text-primary'
              }`}
            >
              <User className="h-4 w-4" />
              <span>My Styles</span>
            </Link>
          </nav>

          <div className="flex items-center space-x-4">
            <ConnectButton />
          </div>
        </div>
      </div>
    </header>
  )
}