import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { CounterProvider } from './config/store.jsx'
import { ThemeProvider } from './config/Theme.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
   <CounterProvider>
    <ThemeProvider>
    <App />
    </ThemeProvider>
    </CounterProvider>
  </StrictMode>,
)
