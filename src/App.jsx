import { Routes, Route } from 'react-router-dom'
import './App.css'
import Header from './components/Header'
import Footer from './components/Footer'
import Home from './assets/pages/Home'
import User from './assets/pages/User'
import PagesA from './assets/pages/pagesA'
import PagesB from './assets/pages/PagesB'
import PagesC from './assets/pages/pagesC'
import PagesD from './assets/pages/pagesD'
import PagesE from './assets/pages/pagesE'

function App() {
  return (
    <>
      <Header />
      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/user" element={<User />} />
          <Route path="/pagesA" element={<PagesA />} />
          <Route path="/pagesB" element={<PagesB />} />
          <Route path="/pagesC" element={<PagesC />} />
          <Route path="/pagesD" element={<PagesD />} />
          <Route path="/pagesE" element={<PagesE />} />
        </Routes>
      </main>

      <Footer />
    </>
  )
}

export default App 
 