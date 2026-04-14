import { StrictMode } from 'react' // Detecting unsafe lifecycle methods, Highlighting potential bugs, Running some functions twice intentionally (like useEffect) to catch side effects, Its also used to mount the App into the DOM.
import { createRoot } from 'react-dom/client' // it enables concurrent features and better rendering performance.
import './index.css'
import App from './App.jsx' // root component, Acts as the entry UI component, Everything in app is rendered inside <App />.
import { AuthProvider } from './context/AuthContext.jsx' // AuthProvider wraps the app and provides global authentication state using React Context API, so any component can access auth data without passing props manually.

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <AuthProvider>
      <App />
    </AuthProvider>
  </StrictMode>,
)
