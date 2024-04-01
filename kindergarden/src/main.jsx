import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App.jsx'
import './index.css'
import { AuthContextProvider } from "@/contexts/AuthContext.jsx";
import AxiosWrapper from "@/components/AxiosWrapper.jsx";

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <AuthContextProvider>
      <AxiosWrapper>
        <App />
      </AxiosWrapper>
    </AuthContextProvider>
  </React.StrictMode>,
)
