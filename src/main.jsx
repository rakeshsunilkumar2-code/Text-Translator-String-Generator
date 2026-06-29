import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import { ApiConfigProvider } from './components/ApiConfigContext'
import './index.css'
import App from './App.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <ApiConfigProvider>
      <BrowserRouter>
        <App />
      </BrowserRouter>
    </ApiConfigProvider>
  </StrictMode>,
)
