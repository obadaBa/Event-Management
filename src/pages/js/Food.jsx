import FoodShowPart2 from "../../components/js/FoodShowPart2";
import FoodPart1Container from "../../components/js/Food/FoodPart1Container";
import GeneralFoodCntainer from "../../components/js/Food/GeneralFoodCntainer";
import DetailsFood from "../../components/js/Food/DetailsFood";
import FoodStatic from "../../components/js/Food/FoodStatic";
import { useContext, useState } from "react";
import { Admen } from "../../context/context";
import Food_add_new from "../../pop-up/js/food_add_new";
export default function Food(){
    const{firstShowFood,setFirstShowFood}=useContext(Admen);
    const{showPoup, setShowPoup} = useContext(Admen)
    const [err, setErr] = useState(null);
    const [showErr , setshowErr] = useState(false);
    const [sucses , setSucses] = useState('')
    const [showSucses , setShowSucses] = useState(false);
    return(
        <>
        <div className="LocationsShowContainer">
           <FoodPart1Container setFirstShowFood={setFirstShowFood}/>
           {
            firstShowFood? 
            <FoodShowPart2/> 
            :
           <div className="FoodShowPart2First">
             {  <span style={{opacity:showErr? 2 : 0,transition:'opacity 2s ease-in-out'}} className='errLocation'>
             <i  style={{marginLeft:"10px",marginRight:"10px"}} className="fa-solid fa-triangle-exclamation"></i> {err}</span>}

             {  <span style={{opacity:showSucses? 2 : 0,transition:'opacity 2s ease-in-out'}} className='blocksucsses'>
            <i  style={{marginLeft:"10px",marginRight:"10px"}} className="fa-solid fa-triangle-exclamation"></i> {sucses}</span>}
             
             {/* ******************************************** */}

            <p className="GeneralInformatoinLocationTitle">General</p>
            <GeneralFoodCntainer/>
            <div className="lineGeneralInformatoinLocationContentpart2"></div>
            <DetailsFood/>
            <div className="lineGeneralInformatoinLocationContentpart2 mt"></div>
            <p className="DetailsInformatoinLocationTitle"> Static</p>
            <FoodStatic setShowPoup={setShowPoup} setErr={setErr} setshowErr={setshowErr}
             setSucses={setSucses} setShowSucses={setShowSucses}/>
          
           </div>
}
        </div>
        { showPoup && <Food_add_new setShowPoup={setShowPoup}/> }
        </>
    )
}