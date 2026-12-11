import { Navigate, Route, Routes } from 'react-router-dom'
import Navbar from './components/Navbar'
import Add from './pages/Add'
import Dashboard from './pages/Dashboard'
import List from './pages/List'
import Orders from './pages/Orders'
import { useState } from 'react'
import Login from './components/Login'

export const backendUrl = import.meta.env.VITE_BACKEND_URL;
export const currency = '₹';

const App = () => {

  const [token, setToken] = useState(
    () => localStorage.getItem('adminToken') || sessionStorage.getItem('adminToken') || ''
  );

  return (
    <div className='flex min-h-screen flex-col bg-cream'>

      {token === "" ? <Login setToken={setToken} /> : <>
        <Navbar setToken={setToken}/>
        <main className='flex-1 px-4 py-6 sm:px-6 sm:py-8 lg:px-10'>
          <div className='mx-auto w-full max-w-360'>
            <Routes>
              <Route path='/' element={<Dashboard />} />
              <Route path='/add' element={<Add token={token}/>} />
              <Route path='/list' element={<List token={token}/>} />
              <Route path='/orders' element={<Orders token={token}/>} />
              <Route path='*' element={<Navigate to='/' replace />} />
            </Routes>
          </div>
        </main>
      </>}

    </div>
  )
}

export default App
