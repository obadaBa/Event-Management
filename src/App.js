/* import BorderRadius from "./components/chart"; */

import Home from "./pages/js/Home-page";
import { Route, Routes } from "react-router-dom"; 
import Createe from "./auth/Creat";
import Forgot from "./auth/Forgot";
import Verify from "./auth/Verify";
import Login from "./auth/Login";
import GoogleCallBack from "./auth/GoogleCallBack";

import Welcome from "./Welcome/js/welcome";
import DashBord from "./pages/js/Dash-Bord";
import LocationsShow from "./pages/js/LocationsShow";
import Food from "./pages/js/Food";
import Drink from "./pages/js/Drinks";
import Accessory from "./pages/js/Accessory";
import RatingPage from "./pages/js/RatingPage";
import Revers from "./pages/js/Revers";


function App() {
  return (
    <div >
      <Routes>
      <Route path="/welcome" element ={ <Welcome/>}/>
      <Route path="/login" element ={ <Login/>}/>
      <Route path="/forgot" element ={ <Forgot/>}/>
      <Route path="/verify"element={ <Verify/>}/>
      <Route path="/Creat" element={<Createe/>}/>
      <Route path="/auth/success"element={<GoogleCallBack/>}/>

      {/* protected path */}
       <Route path="/" element={<DashBord/>}>
       <Route path="/" element = {<Home/>}/>
        <Route path="Rating" element = {<RatingPage/>}/>
        <Route path="/Revers" element = {<Revers/>}/>
       </Route>
       <Route path="/Locations" element={<LocationsShow/>}/>
       <Route path="/Foods" element = {<Food/>}/>
       <Route path="/Drinks" element ={<Drink/>}/>
       <Route path="/Accessory" element ={<Accessory/>}/>
     </Routes>
   {/*   <div >
     <BorderRadius/>
     </div>
      */}
    
    </div>
  );
}

export default App;
