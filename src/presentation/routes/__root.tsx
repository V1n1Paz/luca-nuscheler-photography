import { createRootRoute, Outlet } from '@tanstack/react-router'
import { Header } from '../components/Header'
import { useThemeStore } from '../../libs/zustand/theme'
import { ThemeProvider } from 'styled-components'

const RootLayout = () => {

  const theme = useThemeStore((state) => state.theme)

  return (
  <>
  <ThemeProvider theme={theme}>

    <Header/>
    <Outlet />

  </ThemeProvider>
  </>
  )

}

export const Route = createRootRoute({ component: RootLayout })