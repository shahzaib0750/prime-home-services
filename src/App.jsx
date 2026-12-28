
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Navbar from './components/Navbar'
import Home from './pages/Home'
import About from './pages/About'
import Reviews from './pages/Reviews'
import FAQ from './pages/FAQ'
import Contact from './pages/Contact'
import Plumbing from './pages/services/Plumbing'
import Electrical from './pages/services/Electrical'
import WashingMachine from './pages/services/WashingMachine'
import ACRepair from './pages/services/ACRepair'
import HomeCleaning from './pages/services/HomeCleaning'
import FloatingContactBar from './components/FloatingContactBar'
import './index.css'

const pageRoutes = [
  { path: '/', component: Home },
  { path: '/about', component: About },
  { path: '/reviews', component: Reviews },
  { path: '/faq', component: FAQ },
  { path: '/contact', component: Contact },
  { path: '/services/plumbing', component: Plumbing },
  { path: '/services/electrical', component: Electrical },
  { path: '/services/washing-machine-repair', component: WashingMachine },
  { path: '/services/ac-repair', component: ACRepair },
  { path: '/services/home-cleaning', component: HomeCleaning }
]

function App() {
  return (
    <BrowserRouter>
      <Navbar />

      <main className="page-content">
        <Routes>
          {pageRoutes.map(({ path, component: Page }) => (
            <Route key={path} path={path} element={<Page />} />
          ))}

          <Route
            path="*"
            element={
              <div className="not-found">
                <h1>404</h1>
                <p>Page not found.</p>
              </div>
            }
          />
        </Routes>
      </main>

      <FloatingContactBar />
    </BrowserRouter>
  )
}

export default App
