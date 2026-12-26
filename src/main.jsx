import React from 'react'
import ReactDOM from 'react-dom/client'
// Inter 3.19 (package v4), the version Figma uses: Inter 4 has a wider apostrophe and wraps text differently
import '@fontsource/inter/300.css'
import '@fontsource/inter/400.css'
import '@fontsource/inter/500.css'
import '@fontsource/inter/600.css'
import '@fontsource/inter/700.css'
import '@fontsource/sacramento/400.css' // stands in for Tomatoes where that file is missing (see .gitignore)
import App from './App.jsx'
import './styles.css'

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
)
