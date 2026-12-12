import React from 'react'
import ReactDOM from 'react-dom/client'
import { Amplify } from 'aws-amplify'
import App from './App'
import './styles.css'

async function startApp() {
  try {
    const response = await fetch('/amplify_outputs.json')

    if (response.ok) {
      const outputs = await response.json()
      Amplify.configure(outputs)
    }
  } catch (error) {
    console.info('Amplify backend configuration is not available yet.')
  }

  ReactDOM.createRoot(document.getElementById('root')!).render(
    <React.StrictMode>
      <App />
    </React.StrictMode>,
  )
}

startApp()
