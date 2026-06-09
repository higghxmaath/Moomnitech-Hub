import { lazy } from 'react'
import { Routes, Route } from 'react-router-dom'
import { MainLayout } from '@/components/layout/MainLayout'
import { HomePage } from '@/pages/Home'

const SolutionsPage = lazy(() =>
  import('@/pages/Solutions').then((m) => ({ default: m.SolutionsPage })),
)
const ProductsPage = lazy(() =>
  import('@/pages/Products').then((m) => ({ default: m.ProductsPage })),
)
const AboutPage = lazy(() => import('@/pages/About').then((m) => ({ default: m.AboutPage })))
const ContactPage = lazy(() =>
  import('@/pages/Contact').then((m) => ({ default: m.ContactPage })),
)
const NotFoundPage = lazy(() =>
  import('@/pages/NotFound').then((m) => ({ default: m.NotFoundPage })),
)

function App() {
  return (
    <Routes>
      <Route element={<MainLayout />}>
        <Route index element={<HomePage />} />
        <Route path="solutions" element={<SolutionsPage />} />
        <Route path="products" element={<ProductsPage />} />
        <Route path="about" element={<AboutPage />} />
        <Route path="contact" element={<ContactPage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Route>
    </Routes>
  )
}

export default App
