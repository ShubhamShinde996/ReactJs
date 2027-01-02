import React from 'react'
import {Routes, Route} from 'react-router-dom'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import Home from './Pages/Home'
import About from './Pages/About'
import Product from './Pages/Product'
import NotFound from './Pages/NotFound'
import Men from './Pages/Men'
import Women from './Pages/Women'
import Kids from './Pages/Kids'
import Course from './Pages/Course'
import CourseDetail from './Pages/CourseDetail'
import Navbar2 from './components/Navbar2'





const App = () => {
  return (
    <div className='h-screen bg-black text-white'>
    <Navbar />
    <Navbar2 />
     <Routes>
      <Route path='/' element={<Home/>}/>
      <Route path='/about' element={<About/>}/>

      <Route path='/courses' element={<Course/>}/>
      <Route path='/courses/:id' element={<CourseDetail/>}/>
  


      <Route path='/product' element={<Product/>}>
      <Route path='men' element={<Men/>}/>
      <Route path='women' element={<Women/>}/>
      <Route path='kids' element={<Kids/>}/>
      </Route>
      
      <Route path='*' element={<NotFound/>}></Route>
     </Routes>     
    <Footer />
    </div>
  )
}

export default App