"use client"
import { AuthProvider } from '@/contexts/AuthContext'
import store from '@/store/store'
import React, { Suspense } from 'react'
import { Provider } from 'react-redux'
import AuthGate from './AuthGate'

const AppProvider = ({ children }: { children: React.ReactNode }) => {

  return (
    <Suspense fallback={null}>
      <Provider store={store}>
        <AuthProvider>
          <AuthGate>{children}</AuthGate>
        </AuthProvider>

      </Provider>
    </Suspense>
  )
}

export default AppProvider

