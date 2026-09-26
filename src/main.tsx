import { StrictMode } from 'react'
import ReactDOM from 'react-dom/client'
import { RouterProvider, createRouter } from '@tanstack/react-router'
import { ThemeProvider } from 'styled-components'
import { useThemeStore } from './libs/zustand/theme'
import './libs/i18n/i18n'

import { routeTree } from './presentation//routes/routeTree.gen'

const router = createRouter({ routeTree })

declare module '@tanstack/react-router' {
  interface Register {
  }
}

function AppWithTheme() {
  const theme = useThemeStore((state) => state.theme)

  return (
    <ThemeProvider theme={theme}>
      <RouterProvider router={router} />
    </ThemeProvider>
  )
}

const rootElement = document.getElementById('root')!
if (!rootElement.innerHTML) {
  const root = ReactDOM.createRoot(rootElement)
  root.render(
    <StrictMode>
      <AppWithTheme />
    </StrictMode>,
  )
}