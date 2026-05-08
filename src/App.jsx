
import './App.css'
import { RouterProvider } from 'react-router-dom'
import router from './router/routes'
import { Toaster } from 'sonner'
import useStore from './store/useStore'
import Loader from './components/Loader'

function App() {
  const loading = useStore((state) => state.loading)

  return (
    <>
      {loading && <Loader />}
      <Toaster richColors position="top-right" />
      <RouterProvider router={router} />
    </>
  )
}


export default App
