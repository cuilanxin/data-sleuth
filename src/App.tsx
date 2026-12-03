import { useRoutes, useNavigate } from 'react-router-dom'
import routes from '@/router'
import ErrorBoundary from '@/components/ErrorBoundary'

export default function App() {
  const element = useRoutes(routes)
  const navigate = useNavigate()
  return <ErrorBoundary navigate={navigate}>{element}</ErrorBoundary>
}