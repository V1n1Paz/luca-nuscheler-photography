import { createRootRoute, Outlet } from '@tanstack/react-router'
import { Header } from '../components/Header'
import { Footer } from '../components/Footer'

const RootLayout = () => (
  <>
    <Header />
    <Outlet />
    <Footer />
  </>
)

export const Route = createRootRoute({ component: RootLayout })
