import { useContext, useState } from "react";
import LocationSowPart2 from "../../components/js/LocationShowPart2";
import LocationPart1Container from "../../components/js/Locaton/LocationPart1Container";
import GeneralLocationContainer from "../../components/js/Locaton/GeneralLocationContainer";
import DetailsLocation from '../../components/js/Locaton/DetailsLocation';
import ContactInformation from "../../components/js/Locaton/ContactInformation";
import { Admen } from "../../context/context";
import Location_Add_New from "../../pop-up/js/location_add_new";
export default function LocationsShow(){
  const{firstShowLocation,setFirstShowLocation}=useContext(Admen);
  const{showPoup, setShowPoup} = useContext(Admen)
  const [err, setErr] = useState(null);
  const [showErr , setshowErr] = useState(false);
  const [sucses , setSucses] = useState('')
  const [showSucses , setShowSucses] = useState(false);
    return(
      <>
        <div className="LocationsShowContainer">
           <LocationPart1Container setFirstShowLocation={setFirstShowLocation} err={err} showErr={showErr}  sucssese={sucses} showSucsses={showSucses}/>
           {
            firstShowLocation? 
            <LocationSowPart2/> 
            :
           <div className="LocationsShowPart2First">
            {  <span style={{opacity:showErr? 2 : 0,transition:'opacity 2s ease-in-out'}} className='errLocation'>
            <i  style={{marginLeft:"10px",marginRight:"10px"}} className="fa-solid fa-triangle-exclamation"></i> {err}</span>}

            {  <span style={{opacity:showSucses? 2 : 0,transition:'opacity 2s ease-in-out'}} className=' green'>
            <i  style={{marginLeft:"10px",marginRight:"10px"}} className="fa-solid fa-triangle-exclamation"></i> {sucses}</span>}
             
             {/* ******************************************** */}

            <p className="GeneralInformatoinLocationTitle">General</p>
            <GeneralLocationContainer/>
            <div className="lineGeneralInformatoinLocationContentpart2"></div>
           <DetailsLocation/>
            <div className="lineGeneralInformatoinLocationContentpart2 mt"></div>
            <p className="DetailsInformatoinLocationTitle"> Contact Information</p>
                <ContactInformation  setErr={setErr} setshowErr={setshowErr} setShowSucses={setShowSucses}  setSucses={setSucses}/>
                 
           </div>
}
        </div>

       { showPoup && <Location_Add_New setShowPoup={setShowPoup}/>}
  
        </>
    )
}