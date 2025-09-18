import { useEffect, useState } from 'react';
import imge2 from '../../Asset/Cocktail bartender-amico.png'
import Drink_add_new from '../../pop-up/js/drink_add_new';
import Cookies from 'universal-cookie';
import axios from 'axios';
export default function DrinkShow(){
    const[showPoup, setShowPoup]= useState(false);
    const[count,setCount] = useState([]);
    const cookie = new Cookies('');
    const token = cookie.get('Barer');
    useEffect(()=>{
        axios.get('http://192.168.101.124:8000/api/get/drinks/count',{
            headers:{
                Accept: "*/*",
            Authorization: "Bearer " + token 
            }
        }).then((data)=>setCount([data.data]))
        .catch((err)=>console.log(err))
    },[])
    return(
        <>
        <div className="FoodShowPart2First">
        <h1 className="TitleFoodShowPart2First">Select  drink to see his ditails...</h1>
<img className="ImgFoodShowPart2First" src={imge2} alt="" />
<div className="addContainer">
    {count.map((e)=>{return <button onClick={()=>{setShowPoup(true)}} className="AddFood"><p className="FoodCount">{e.count}</p> add drink</button> })}

</div>
       </div>
       {
            showPoup && <Drink_add_new setShowPoup={setShowPoup}/>
        }

       </>
    )
}