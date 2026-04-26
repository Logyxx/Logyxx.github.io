import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Navbar from './components/Navbar'
import Home from './pages/Home'
import DocFlow from './pages/DocFlow'
import NewsIQ from './pages/NewsIQ'

export default function App() {
  return (
    <BrowserRouter>
      <div className="min-h-screen bg-bg-primary text-ink-primary">
        <Navbar />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/docflow" element={<DocFlow />} />
          <Route path="/newsiq" element={<NewsIQ />} />
        </Routes>
      </div>
    </BrowserRouter>
  )
}
