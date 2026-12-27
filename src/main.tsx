import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import ScorecardApp from './Victor Linkedin/ScorecardApp'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <ScorecardApp />
  </StrictMode>,
)
