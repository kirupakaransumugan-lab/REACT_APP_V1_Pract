import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import './css/animate.css'
import './css/flex-slider.css'
import './css/fontawesome.css'
import './css/owl.css'
import './css/templatemo-tale-seo-agency.css'
import App from './App.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
