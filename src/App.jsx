

import { Routes, Route} from 'react-router-dom'
import './App.css'
import LandingPage from './pages/LandingPage'
import ResumeGeneratorPage from './pages/ResumeGeneratorPage'
import Edit from './components/Edit'
import Footer from './components/Footer'
import Header from './components/Header'
import Preview from './components/Preview'
import Steps from './components/Steps'
import PageNotFound from './pages/PageNotFound'
import Form from './components/Form'
import History from './pages/History'



function App() {


  return (
    <>
    <Header/>
      <Routes>
        <Route path='/' element={<LandingPage />} />
        <Route path='/resume' element={<ResumeGeneratorPage />} />
        <Route path='/history' element={<History />} />
       
       
         <Route path='/steps' element={<Steps />} />
       
        <Route path='/form' element={<Form />} />
         <Route path='*' element={<PageNotFound />} />
        
       
      </Routes>

    <Footer/>
    </>
  )
}

export default App
