import React from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import App from './App.jsx'
import 'swiper/css'
import 'swiper/css/a11y'
import 'swiper/css/effect-fade'
import './styles/variables.css'
import './style.css'
import './styles/sliders.css'
import './styles/pages/controls.css'


createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </React.StrictMode>,
)
