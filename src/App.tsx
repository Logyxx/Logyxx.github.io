import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Navbar from './components/Navbar'
import Home from './pages/Home'
import NewsIQ from './pages/NewsIQ'

export default function App() {
  return (
    <BrowserRouter>
      <div className="min-h-screen bg-bg-primary text-ink-primary">
        <Navbar />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/newsiq" element={<NewsIQ />} />
        </Routes>
      </div>
    </BrowserRouter>
  )
}
