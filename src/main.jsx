//Nolan Makinen
//2026-03-26
//Assignment 3: Product Catalog SPA with Routing and Custom Hook

import React from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import 'bootstrap/dist/css/bootstrap.min.css'
import App from './App.jsx'

const root = document.getElementById('root')
createRoot(root).render(
  <BrowserRouter>
    <App />
  </BrowserRouter>
)
