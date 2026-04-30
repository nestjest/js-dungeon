import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import '@fontsource/press-start-2p/latin.css'
import '@fontsource/press-start-2p/cyrillic.css'
import './index.css'
import App from './App.tsx'
import { startAnimatedTitle } from './shared/lib/animated-title.ts'

startAnimatedTitle()

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
