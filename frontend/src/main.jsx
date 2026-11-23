import React from 'react'
import ReactDOM from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import { Toaster } from 'react-hot-toast'
import App from './App.jsx'
import './index.css'

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <BrowserRouter>
      <App />
      <Toaster
        position="top-right"
        toastOptions={{
          style: {
            background: '#16213e',
            color: '#fff',
            border: '1px solid rgba(236,72,153,0.3)',
            backdropFilter: 'blur(10px)',
          },
          success: {
            iconTheme: { primary: '#ec4899', secondary: '#1a0a2e' },
          },
        }}
      />
    </BrowserRouter>
  </React.StrictMode>,
)
