import { Routes,Route } from "react-router-dom";
import { App } from "./App";
import { Navbar} from "./components/Navbar"
import Footer from "./components/Footer";
import NewsDashboard from "./pages/NewsDashboard";
import NewsSearch from "./components/NewsSearch";
import EntertainmentDashboard from "./pages/EntertainmentDashboard";
import TrendingNews from "./pages/TrendsDashboard";
const RouterPage=()=>{
    return(
        <div className="min-h-screen flex flex-col justify-between bg-gradient-to-r from-gray-200 to-gray-400">  
        <Navbar/>
        <Routes>
            <Route path="/" element={<App/>}
            />
            <Route path='/news' element={<NewsDashboard/>}/>
            <Route path='/search' element={<NewsSearch/>}/>
            <Route path='/entertainment' element={<EntertainmentDashboard/>}/>
            <Route path='/trending' element={<TrendingNews/>}/>
        </Routes>
        <Footer/>
         </div>
    )
}
export default RouterPage;  