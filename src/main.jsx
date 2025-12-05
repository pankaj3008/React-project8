
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { BrowserRouter } from 'react-router-dom'

import { Provider } from 'react-redux'
import { store } from './redux/store.js'
import { PrivateRoutesProvider } from './routes/privateRoutes.jsx'

createRoot(document.getElementById('root')).render(
<>


  <BrowserRouter>
    <PrivateRoutesProvider>
        <Provider store={store}>
          <App />
        </Provider>
    </PrivateRoutesProvider>
  
  </BrowserRouter>

</>

)
