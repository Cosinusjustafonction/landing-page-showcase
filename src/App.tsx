import React from 'react'
import { Routes, Route, Link } from 'react-router-dom'
import { Home } from './pages/Home'
import { Design1 } from './pages/Design1'
import { Design2 } from './pages/Design2'
import { Design3 } from './pages/Design3'

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/design-1" element={<Design1 />} />
      <Route path="/design-2" element={<Design2 />} />
      <Route path="/design-3" element={<Design3 />} />
    </Routes>
  )
}
