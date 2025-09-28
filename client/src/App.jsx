import React from 'react'
import { Route,Routes, useLocation } from 'react-router-dom'
import MovieDetails from './pages/MovieDetails'
import Movies from './pages/Movies'
import SeatLayout from './pages/SeatLayout'
import Favorite from './pages/Favorite'
import Home from './pages/Home'
import Footer from './components/Footer'
import Navbar from './components/Navbar'

import MyBookings from './pages/MyBookings'
import {Toaster} from 'react-hot-toast'
import Layout from './pages/admin/Layout'
import AddShows from './pages/admin/AddShows'
import ListShows from './pages/admin/ListShows'
import ListBookings from './pages/admin/ListBookings'
import Dashboard from './pages/admin/Dashboard'


const App = () => {
  const isAdmin = useLocation().pathname.startsWith('/admin')
  return (
    <>
    <Toaster/>
    {!isAdmin && <Navbar/>}
    <Routes>
      <Route path='/' element={<Home />} />
      <Route path='/movies' element={<Movies />} />
      <Route path='/movies/:id' element={<MovieDetails />} />
      <Route path='/movie/:id/:date' element={<SeatLayout />} />
      <Route path='/my-bookings' element={<MyBookings />} />
      <Route path='/favorite' element={<Favorite />} />

      <Route path="/admin/*" element={<Layout/>}>
        <Route index element={<Dashboard/>}/>
        <Route path='add-shows' element={<AddShows/>}/>
        <Route path='list-shows' element={<ListShows/>}/>
        <Route path='list-bookings' element={<ListBookings/>}/>
      </Route>

    </Routes>
   {!isAdmin &&  <Footer />}
    </>
  )
}

export default App