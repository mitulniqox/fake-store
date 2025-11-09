import { BrowserRouter as Router } from 'react-router-dom'
import './App.css'
import Navbar from './components/Navbar'
import Sidebar from './components/Sidebar'
import Footer from './components/Footer'
import ConfigRoutes from './routes/ConfigRoutes'

function App() {
  return (
    <>
      <Router>
        <Navbar />
        <Sidebar />
        <ConfigRoutes />
        <Footer />
      </Router>
    </>
  )
}

export default App
