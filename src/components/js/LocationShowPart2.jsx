import { useContext, useState } from 'react';
import imge2 from '../../Asset/wwwe.png'
import Location_add_new from '../../pop-up/js/location_add_new';
import { Admen } from '../../context/context';
export default function LocationSowPart2(){
    const{showPoup, setShowPoup} = useContext(Admen)
    return(
        <>
       
            
        <div className="LocationsShowPart2First">
        <h1 className="TitleLocationsShowPart2First">Select location to see his ditails...</h1>
<img className="ImgLocationsShowPart2First" src={imge2} alt="" />
<div className="addContainer">
<button onClick={()=>{setShowPoup(true)}} className="AddLocation"><p className="PlaceCount">230 place</p> AddLocation</button>
</div>
       </div>
       {
            showPoup && <Location_add_new setShowPoup={setShowPoup}/>
        }

       </>
    )
}