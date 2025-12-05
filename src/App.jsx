
import { Route, Routes } from 'react-router-dom'
import './App.css'
import { Login } from './pages/login'
import { Home } from './pages/home'
import { Private } from './routes/private'
// import { NavLink } from "react-router-dom";
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap/dist/js/bootstrap.bundle.min.js";
import { Favorite } from './pages/favorite'
import { useContext } from 'react'
import { PrivateRoutes } from './routes/privateRoutes'
import { Register } from './pages/register'
import "./pages/login.css"



function App() {

   let { user } = useContext(PrivateRoutes);
  

  return (
    <>
      

      



      <Routes>
        <Route path='/' element={<Login/>}/>
        <Route path='register' element={<Register/>}/>

        <Route path="/home" element={<Private><Home user={user}/></Private>} />
        <Route path="/favorite" element={<Private><Favorite/></Private>} />

      </Routes>
    </>
  )
}

export default App
