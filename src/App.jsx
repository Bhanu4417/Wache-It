import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import { Route,Routes, BrowserRouter } from 'react-router-dom'
import Start from './components/Start'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import Login from './components/Login'
import OAuthSuccess from './components/pages/OAuthSuccess'
import CompleteProfile from './components/pages/CompleteProfile'
import Dashboard from './components/Dashboard'
import './App.css'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>

<Routes>
<Route path="/" element={<Start />} />
<Route path="/getstarted" element={<Login />} />
 <Route path="/oauth-success" element={<OAuthSuccess />} />
 <Route path="/complete-profile" element={<CompleteProfile />} />
 <Route path="/dashboard" element={<Dashboard />} />
 <Route path="/login" element={<Login />} />
</Routes>

    </>
  )
}

export default App
