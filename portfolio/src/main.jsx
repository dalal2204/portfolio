import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import PortfolioLayout from './PortfolioLayout.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <PortfolioLayout/>
  </StrictMode>,
)
