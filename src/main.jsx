import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App.jsx'
import LanguageProvider from './i18n/LanguageProvider.jsx'
import './index.css'
// Loaded after index.css on purpose: the 3D layer refines a handful of
// existing rules and relies on being later in the cascade to do it.
import './effects3d/effects3d.css'
// Last in the cascade: styles the components added on top of both layers
// (section headings, hero stats, tech chips, skip link, scroll progress).
import './styles/enhancements.css'

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <LanguageProvider>
      <App />
    </LanguageProvider>
  </React.StrictMode>,
)
