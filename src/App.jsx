// import React from 'react'
import { Routes, Route } from 'react-router-dom'
import SearchBar from './components/SearchBar'
import Tabs from './components/Tabs'
import ResultGrid from './components/ResultGrid'
import HomePage from './pages/HomePage'
import CollectionPage from './pages/CollectionPage'
import Navbar from './components/Navbar'
import { ToastContainer } from 'react-toastify';

const App = () => {
  return (
    <div className='h-screen min-h-full w-full text-white bg-gray-950 pb-10'>
      <Navbar/>
      <Routes>
        <Route path='/' element={<HomePage/>} />
        <Route path='/collection' element={<CollectionPage/>} />
      </Routes>
      <ToastContainer />
    </div>

  )
}

export default App
