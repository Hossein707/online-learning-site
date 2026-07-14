import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'

import { RouterProvider } from 'react-router'
import { router } from './routes/index.jsx'
import { Provider } from 'react-redux'
import { store } from './store/index.js'
import { ToastContainer } from 'react-toastify'
// import { AuthProvider } from './component/context/AuthProvider.jsx'



createRoot(document.getElementById('root')).render(
  <StrictMode>
    {/* <AuthProvider> */}
      <Provider store={store}>
        <RouterProvider router={router} />
        <ToastContainer />
      </Provider>
    {/* </AuthProvider> */}

  </StrictMode>,
)
