import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Heroes from './pages/Heroes'
import Home from './pages/Home'
import HeroDetails from './pages/HeroDetails'
import NotFound from './pages/NotFound'

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/heroes" element={<Heroes />} />
        <Route path="/hero/:id" element={<HeroDetails />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </BrowserRouter>
  )
}
