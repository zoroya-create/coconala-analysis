import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Layout from './components/layout/Layout'
import Dashboard from './pages/Dashboard'
import ThumbnailSimulator from './pages/ThumbnailSimulator'
import PositioningMap from './pages/PositioningMap'

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Dashboard />} />
          <Route path="simulator" element={<ThumbnailSimulator />} />
          <Route path="positioning" element={<PositioningMap />} />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}

export default App
