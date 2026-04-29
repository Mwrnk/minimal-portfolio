import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Index from './pages/Index'
import ProjectDiscentia from './pages/ProjectDiscentia'

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Index />} />
        <Route path="/project/discentia" element={<ProjectDiscentia />} />
      </Routes>
    </BrowserRouter>
  )
}
