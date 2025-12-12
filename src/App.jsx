

import React from 'react'
import './App.css'
import LandingPage  from './stores/pages/LandingPage'
import {Routes,Route, BrowserRouter} from 'react-router-dom'
import MobilePage from './stores/pages/MobilePage'
import AcPage from './stores/pages/AcPage'
import BookPage from './stores/pages/BookPage'
import ComputersPage from './stores/pages/ComputersPage'
import FridgePage from './stores/pages/FridgePage'
import FurniturePage from './stores/pages/FurniturePage'
import KitchenPage from './stores/pages/KitchenPage'
import MenPage from './stores/pages/MenPage'  
import ProDataPage from './stores/pages/ProDataPage'
import SpeakerPage from './stores/pages/SpeakerPage'
import TvPage from './stores/pages/TvPage'
import WomanPage from './stores/pages/WomanPage'
import WatchPage from './stores/pages/WatchPage'
// import MobileSingle from './stores/pages/MobileSingle'
import UserCart from './stores/UserCart'



const App = () => {
  return (
    <div>
      
        <Routes>
          <Route path='/' element={<LandingPage />} />
          <Route path='/mobiles' element={<MobilePage />} />
          <Route path='/ac' element={<AcPage/>}/>
          <Route path='/books' element={<BookPage/>}/>
     <Route path='/computers' element={<ComputersPage/>}/>
     <Route path='/fridge' element={<FridgePage/>}/>
     <Route path='/furniture' element={<FurniturePage/>}/>
     <Route path='/kitchen' element={<KitchenPage/>}/>
     <Route path='/men' element={<MenPage/>}/>
     <Route path='/proData' element={<ProDataPage/>}/>
     <Route path='/speaker' element={<SpeakerPage/>}/>
     <Route path='/tv' element={<TvPage/>}/>
     <Route path='/watch' element={<WatchPage/>}/>
     <Route path='/woman' element={<WomanPage/>}/>
     {/* <Route path='/mobiles/:id' element={<MobileSingle/>}/> */}
     <Route path='/cart' element={<UserCart/>}/>
     

    </Routes>

  </div>
  )
}

export default App





