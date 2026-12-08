import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { RouterProvider } from 'react-router/dom'
import { router } from './app/router'
import { SmoothScroll } from './app/SmoothScroll'
import './index.css'
import './shared/i18n'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <SmoothScroll>
      <RouterProvider router={router} />
    </SmoothScroll>
  </StrictMode>,
)
