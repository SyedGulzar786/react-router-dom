import React from 'react'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import Home from '../pages/Home'
import About from '../pages/about'
import Contact from '../pages/Contact'
import AppNavbar from '../components/AppNavbar'
import AppNotFound from '../components/AppNotFound'

const Router = () => {
  return (
    <BrowserRouter>
    <Routes>
        <Route path='*' element={<AppNotFound/>} />
        <Route path='/home' element={<AppNavbar><Home/></AppNavbar>} />
        <Route path='/about' element={<AppNavbar><About/></AppNavbar>} />
        <Route path='/contact' element={<AppNavbar><Contact/></AppNavbar>} />
    </Routes>
    </BrowserRouter>
  )
}

export default Router