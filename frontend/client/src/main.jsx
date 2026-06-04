import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
 
import { BrowserRouter } from 'react-router-dom'
import  RouterPage  from './Routerpage.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
      <RouterPage />
    </BrowserRouter>
  </StrictMode>,
)
