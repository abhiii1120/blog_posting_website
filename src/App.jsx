import React from 'react'
import AppRoutes from './routes/AppRoutes'
import Navbar from './components/Navbar'
import { AuthProvider } from './context/AuthContext'
import { BlogProvider } from './context/BlogContext'

const App = () => {
  return (
    <div>
      <AuthProvider>
        <BlogProvider>
      <AppRoutes/>
      </BlogProvider>
      </AuthProvider>
    </div>
  )
}

export default App