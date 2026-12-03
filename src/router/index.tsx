import type { RouteObject } from 'react-router-dom'
import Home from '@/pages/home'
import NotFound from '@/pages/not-found'

const routes: RouteObject[] = [
  {
    path: '/',
    element: <Home />,
  },
  {
    path: '/home',
    element: <Home />,
  },
  {
    path: '*',
    element: <NotFound />,
  },
]

export default routes