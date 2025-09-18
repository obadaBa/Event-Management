import { useContext, useState } from 'react';
import imge2 from '../../Asset/Chef-amico.png'
import Food_add_new from '../../pop-up/js/food_add_new';
import { Admen } from '../../context/context';
export default function FoodShowPart2(){
    const{showPoup, setShowPoup} = useContext(Admen)
    return(
        <>
        <div className="FoodShowPart2First">
        <h1 className="TitleFoodShowPart2First">Select  food to see his ditails...</h1>
<img className="ImgFoodShowPart2First" src={imge2} alt="" />
<div className="addContainer">
<button onClick={()=>{setShowPoup(true)}} className="AddFood"><p className="FoodCount">230 place</p> AddFood</button>
</div>
       </div>
       {
            showPoup && < Food_add_new setShowPoup={setShowPoup}/>
        }

       </>
    )
}