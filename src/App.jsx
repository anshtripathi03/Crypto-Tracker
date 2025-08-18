import { Route, Routes,useLocation } from 'react-router-dom'
import useData from './hooks/UseData'
import Search from './components/Search'
import './index.css'
import Home from './components/Home'
import Coindetail from './components/Coindetail'
function App() {
  const {info} = useData();
  console.log(info)

  return (
    <div className='text-white h-screen w-full' md:p-1 style={{backgroundImage:`url("https://carnegieendowment.org/static/media/images/iStock-1817460767.jpg")`,
    backgroundSize: "cover",       
    backgroundPosition: "center", 
    backgroundRepeat: "no-repeat"
    }}>
      <Routes>
        <Route path='/' element={<Home/>}/>
        <Route path='/search' element={<Search />}/>
        <Route path='/coindetail/:id' element={<Coindetail />}/>
      </Routes>
      </div>
  )
}

export default App
