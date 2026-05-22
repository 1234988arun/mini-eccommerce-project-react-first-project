import { BrowserRouter, Routes, Route } from "react-router-dom"
import Nav from './components/Nav'
import Footer from "./components/Footer"
import Home from "./Pages/Home"
import Shop from "./Pages/Shop"
import Contact from "./Pages/Contact"
import Cart from "./Pages/Cart"
import { dummydata } from "./components/DummyData"
import { useState } from "react"

const App = () => {
   const [cate, setCate] = useState(dummydata)
  
    const updateCategory =(name)=>{
      if(name === "All"){
       setCate(dummydata)
      }
      else{
        const filterItems = dummydata.filter((item)=>(
          item.category === name
        ))
        setCate(filterItems)
      }
    }
  return (
    <>
    <BrowserRouter>
       <Nav/>
      <Routes>
       <Route path="/" element={<Home cate={cate}  updateCategory={updateCategory}/>}/>
       <Route path="/shop" element={<Shop cate={cate} updateCategory={updateCategory}/>}/>
       <Route path="/contact" element={<Contact/>}/>
       <Route path="/cart" element={<Cart/>}/>
      </Routes>
       <Footer/>
    </BrowserRouter>
    </>
  )
}

export default App
