import { useContext, useState } from "react";
import AccessoryPart2 from "../../components/js/AccessoryPart2";
import AccessoryPart1Container from "../../components/js/AccessoryPart1Container";

import DetailsAccessory from "../../components/js/Details_Accessory";
import StaticAccessory from "../../components/js/Static_Accessory";
import GeneralAccessoryContainer from "../../components/js/GeneralAccessoryContainer";
import { Admen } from "../../context/context";
import Accessory_add_new from "../../pop-up/js/accessory_add_new";
export default function Accessory(){
    const{firstShow,setFirstShow}=useContext(Admen);
    const{showPoup, setShowPoup} = useContext(Admen);
    const [err, setErr] = useState(null);
  const [showErr , setshowErr] = useState(false);
  const [sucses , setSucses] = useState('')
  const [showSucses , setShowSucses] = useState(false);
    return(
      <>
      <div className="LocationsShowContainer">
      <AccessoryPart1Container setFirstShow={setFirstShow}/>
      {
       firstShow? 
       <AccessoryPart2/> 
       :
      <div className="FoodShowPart2First">
         {  <span style={{opacity:showErr? 2 : 0,transition:'opacity 2s ease-in-out'}} className='errLocation'>
         <i  style={{marginLeft:"10px",marginRight:"10px"}} className="fa-solid fa-triangle-exclamation"></i> {err}</span>}

         {  <span style={{opacity:showSucses? 2 : 0,transition:'opacity 2s ease-in-out'}} className='blocksucsses'>
            <i  style={{marginLeft:"10px",marginRight:"10px"}} className="fa-solid fa-triangle-exclamation"></i> {sucses}</span>}
             
             {/* ******************************************** */}

       <p className="GeneralInformatoinLocationTitle">General</p>
     <GeneralAccessoryContainer/>
       <div className="lineGeneralInformatoinLocationContentpart2"></div>
      <DetailsAccessory/>
       <div className="lineGeneralInformatoinLocationContentpart2 mt"></div>
       <p className="DetailsInformatoinLocationTitle"> Static</p>
       <StaticAccessory setShowPoup={setShowPoup} setErr={setErr} setshowErr={setshowErr} setSucses={setSucses} setShowSucses={setShowSucses}/>
     
      </div>
}
   </div>
   { showPoup && < Accessory_add_new setShowPoup={setShowPoup}/>}
   </>
    )
}