import { createContext, useContext, useState, useEffect } from 'react'

const UserContext = createContext()

export function UserProvider({ children }) {
  const [user, setUser] = useState(null)
  const [savedHairstyles, setSavedHairstyles] = useState([])
  const [uploadedPhotos, setUploadedPhotos] = useState([])
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    // Simulate loading user data
    const loadUserData = () => {
      try {
        const savedUser = localStorage.getItem('stylesnap_user')
        const savedStyles = localStorage.getItem('stylesnap_saved_styles')
        const savedPhotos = localStorage.getItem('stylesnap_uploaded_photos')
        
        if (savedUser) {
          setUser(JSON.parse(savedUser))
        }
        if (savedStyles) {
          setSavedHairstyles(JSON.parse(savedStyles))
        }
        if (savedPhotos) {
          setUploadedPhotos(JSON.parse(savedPhotos))
        }
      } catch (error) {
        console.error('Error loading user data:', error)
      } finally {
        setIsLoading(false)
      }
    }

    loadUserData()
  }, [])

  const saveHairstyle = (hairstyle) => {
    const updatedStyles = [...savedHairstyles, { ...hairstyle, id: Date.now() }]
    setSavedHairstyles(updatedStyles)
    localStorage.setItem('stylesnap_saved_styles', JSON.stringify(updatedStyles))
  }

  const addUploadedPhoto = (photo) => {
    const updatedPhotos = [...uploadedPhotos, { ...photo, id: Date.now(), timestamp: Date.now() }]
    setUploadedPhotos(updatedPhotos)
    localStorage.setItem('stylesnap_uploaded_photos', JSON.stringify(updatedPhotos))
  }

  const createUser = (userData) => {
    const newUser = { ...userData, id: Date.now() }
    setUser(newUser)
    localStorage.setItem('stylesnap_user', JSON.stringify(newUser))
  }

  const value = {
    user,
    savedHairstyles,
    uploadedPhotos,
    isLoading,
    saveHairstyle,
    addUploadedPhoto,
    createUser
  }

  return (
    <UserContext.Provider value={value}>
      {children}
    </UserContext.Provider>
  )
}

export function useUser() {
  const context = useContext(UserContext)
  if (!context) {
    throw new Error('useUser must be used within a UserProvider')
  }
  return context
}