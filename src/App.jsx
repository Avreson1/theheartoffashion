import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom'
import { Layout } from './components/Layout'
import { HomePage } from './pages/HomePage'
import { CollectionPage } from './pages/CollectionPage'
import { StoryPage } from './pages/StoryPage'
import { ProcessPage } from './pages/ProcessPage'
import { BookFittingPage } from './pages/BookFittingPage'
import { LookbookPage } from './pages/LookbookPage'
import { ContactPage } from './pages/ContactPage'

export function App() {
  return (
    <BrowserRouter>
      <Layout>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/collection" element={<CollectionPage />} />
          <Route path="/story" element={<StoryPage />} />
          <Route path="/process" element={<ProcessPage />} />
          <Route path="/book" element={<BookFittingPage />} />
          <Route path="/lookbook" element={<LookbookPage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </Layout>
    </BrowserRouter>
  )
}

export default App
