import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'

// Ensure the root element exists
const rootElement = document.getElementById('root')
if (rootElement) {
  console.log('Root element found, rendering React app...')
  createRoot(rootElement).render(
    <StrictMode>
      <App />
    </StrictMode>,
  )
  console.log('React app rendered successfully')
} else {
  console.error('Failed to find the root element')
  // Fallback: try to create the root element
  const newRoot = document.createElement('div')
  newRoot.id = 'root'
  document.body.appendChild(newRoot)
  createRoot(newRoot).render(
    <StrictMode>
      <App />
    </StrictMode>,
  )
}