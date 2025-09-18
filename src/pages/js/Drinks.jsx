
import { useContext, useState } from "react";
import DrinkShow from "../../components/js/DrinkShowPart2";
import DrinkPart1Container from "../../components/js/Drink/DrinkPart1Container";
import GeneralDrinkContainer from "../../components/js/Drink/GeneralDrinkContainer";
import DetailsDrink from "../../components/js/Drink/DetailsDrink";
import DrinkStatic from "../../components/js/Drink/DrinkStatic";
import { Admen } from "../../context/context";
import Drink_add_new from "../../pop-up/js/drink_add_new";
export default function Drink(){
    const{firstShowDrink,setFirstShowDrink}=useContext(Admen);
    const{showPoup, setShowPoup} = useContext(Admen)
    const [err, setErr] = useState(null);
  const [showErr , setshowErr] = useState(false);
  const [sucses , setSucses] = useState('')
  const [showSucses , setShowSucses] = useState(false);
  
    return(
      <>
      <div className="LocationsShowContainer">
      <DrinkPart1Container setFirstShowDrink={setFirstShowDrink}/>
      {
       firstShowDrink? 
       <DrinkShow/> 
       :
      <div className="FoodShowPart2First">
         {  <span style={{opacity:showErr? 2 : 0,transition:'opacity 2s ease-in-out'}} className='errLocation'>
         <i  style={{marginLeft:"10px",marginRight:"10px"}} className="fa-solid fa-triangle-exclamation"></i> {err}</span>}
       <p className="GeneralInformatoinLocationTitle">General</p>
      <GeneralDrinkContainer/>
       <div className="lineGeneralInformatoinDrinkContentpart2"></div>
       <DetailsDrink/>
       <div className="lineGeneralInformatoinDrinkContentpart2 mtDrink"></div>
       <p className="DetailsInformatoinLocationTitle"> Static</p>
     <DrinkStatic setShowPoup={setShowPoup} setShowSucses={setShowSucses}  setSucses={setSucses}  setErr={setErr} setshowErr={setshowErr}/>  
     
      </div>
}
   </div>
   { showPoup && <Drink_add_new setShowPoup={setShowPoup}/>}
   </>
    )
}