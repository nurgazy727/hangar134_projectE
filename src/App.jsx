import './App.css'
import Header from './components/header/header'
import { Routes, Route } from 'react-router-dom'
import HomePage from './pages/homepage/homepage'
import Footer from './components/footer/footer'

function App() {
 

  return (
    <div className='App'>
      {/* <Header/> */}
      <Routes>
        <Route path='/' element={<HomePage />} />
      </Routes>
      <Footer />
    </div>
  )
}

export default App
