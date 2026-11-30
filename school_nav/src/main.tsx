import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'

createRoot(document.getElementById('root')!).render( // Note: ! just makes the return type of document.getlElementByID('root') to not null if returned
  <StrictMode>
    <App />
  </StrictMode>,
)
