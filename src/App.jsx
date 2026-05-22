import {
  BrowserRouter,
  Routes,
  Route,
  useLocation,
} from 'react-router-dom'
import { useState } from 'react'

import Header from './components/Header'
import Footer from './components/Footer'

import Home from './pages/Home'
import FunctionHall from './pages/FunctionHall'
import Community from './pages/Community'
import Shops from './pages/Shops'
import Governance from './pages/Governance'

import Login from './pages/Login'
// import Register from './pages/Register'

function Layout() {

  const location = useLocation()

  // LOGIN & REGISTER PAGES
  const authPages =
    location.pathname === '/login' ||
    location.pathname === '/register'

    const [isLoggedIn, setIsLoggedIn] = useState(false)

  return (

    <div className='bg-lightbg min-h-screen flex flex-col'>

      {/* HEADER HIDE */}
      {!authPages && <Header />}

      <main className={`${!authPages ? 'pt-10' : ''} flex-grow`}>

        <Routes>

          <Route path='/' element={<Home />} />

          <Route
            path='/functionhall'
            element={<FunctionHall />}
          />

          <Route
            path='/community'
            element={
              <Community
                isLoggedIn={isLoggedIn}
              />
            }
          />
          {/* <Route
            path='/community'
            element={<Community />}
          /> */}

          <Route
            path='/shops'
            element={<Shops />}
          />

          <Route
            path='/governance'
            element={<Governance />}
          />

          {/* AUTH PAGES */}
          {/* <Route path='/login' element={<Login />} /> */}
          <Route
            path='/login'
            element={
              <Login
                setIsLoggedIn={setIsLoggedIn}
              />
            }
          />

          {/* <Route
            path='/register'
            element={<Register />}
          /> */}

        </Routes>

      </main>

      {/* FOOTER HIDE */}
      {!authPages && <Footer />}

    </div>
  )
}

function App() {

  return (

    <BrowserRouter>
      <Layout />
    </BrowserRouter>

  )
}

export default App

// import { BrowserRouter, Routes, Route } from 'react-router-dom'

// import Header from './components/Header'
// import Footer from './components/Footer'

// import Home from './pages/Home'
// import FunctionHall from './pages/FunctionHall'
// import Community from './pages/Community'
// import Shops from './pages/Shops'
// import Governance from './pages/Governance'

// import Login from './pages/Login'
// import Register from './pages/Register'

// function App() {
//   return (
//     <BrowserRouter>

//       <div className='bg-lightbg min-h-screen flex flex-col'>

//         <Header />

//         <main className='flex-grow pt-10'>

//           <Routes>
//             <Route path='/' element={<Home />} />
//             <Route path='/functionhall' element={<FunctionHall />} />
//             <Route path='/community' element={<Community />} />
//             <Route path='/shops' element={<Shops />} />
//             <Route path='/governance' element={<Governance />} />

//             <Route path='/login' element={<Login />} />
//             <Route path='/register' element={<Register />} />
//           </Routes>

//         </main>

//         <Footer />

//       </div>

//     </BrowserRouter>
//   )
// }

// export default App