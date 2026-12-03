import { useRoutes } from 'react-router-dom'
import routes from '@/router'
import ErrorBoundary from '@/components/ErrorBoundary'

export default function App() {
  const element = useRoutes(routes)
  return <ErrorBoundary >{element}</ErrorBoundary>
}