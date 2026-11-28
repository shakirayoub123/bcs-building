import { Navigate, Route, Routes } from 'react-router-dom'
import { MotionConfig } from 'framer-motion'
import { PublicLayout } from './components/layout'
import Home from './pages/Home'
import About from './pages/About'
import Gallery from './pages/Gallery'
import Events from './pages/Events'
import Announcements from './pages/Announcements'
import Contact, { NotFound } from './pages/Contact'
import AdminLayout from './admin/AdminLayout'
import Login from './admin/Login'
import Dashboard from './admin/Dashboard'
import CrudPage from './admin/CrudPage'
import Enquiries from './admin/Enquiries'
import Settings from './admin/Settings'

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <Routes>
        <Route element={<PublicLayout />}>
          <Route index element={<Home />} />
          <Route path="about" element={<About />} />
          <Route path="products" element={<Navigate to="/#materials" replace />} />
          <Route path="gallery" element={<Gallery />} />
          <Route path="events" element={<Events />} />
          <Route path="announcements" element={<Announcements />} />
          <Route path="contact" element={<Contact />} />
          <Route path="*" element={<NotFound />} />
        </Route>
        <Route path="admin/login" element={<Login />} />
        <Route path="admin" element={<AdminLayout />}>
          <Route index element={<Dashboard />} />
          <Route path="enquiries" element={<Enquiries />} />
          {['products', 'gallery', 'events', 'announcements', 'notices', 'leadership', 'savings'].map((c) => (
            <Route key={c} path={c} element={<CrudPage col={c} />} />
          ))}
          <Route path="settings" element={<Settings />} />
        </Route>
      </Routes>
    </MotionConfig>
  )
}
