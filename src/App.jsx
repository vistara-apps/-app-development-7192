import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import Header from './components/Layout/Header'
import HomePage from './pages/HomePage'
import DashboardPage from './pages/DashboardPage'
import StyleVisualizerPage from './pages/StyleVisualizerPage'
import { UserProvider } from './contexts/UserContext'

function App() {
  return (
    <UserProvider>
      <Router>
        <div className="min-h-screen bg-background">
          <Header />
          <main>
            <Routes>
              <Route path="/" element={<HomePage />} />
              <Route path="/dashboard" element={<DashboardPage />} />
              <Route path="/visualizer" element={<StyleVisualizerPage />} />
            </Routes>
          </main>
        </div>
      </Router>
    </UserProvider>
  )
}

export default App