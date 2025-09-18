import axios from 'axios';
import imge2 from '../../Asset/Checking boxes-amico.png'
import Accessory_add_new from '../../pop-up/js/accessory_add_new';
import { useEffect, useState } from "react";
import Cookies from 'universal-cookie';
export default function AccessoryPart2(){
    const[showPoup, setShowPoup]= useState(false);
    const[count,setCount] = useState([]);
    const cookie = new Cookies('');
                const token = cookie.get('Barer');
    useEffect(()=>{
        axios.get('http://192.168.101.124:8000/api/get/accessories/count',{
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
        <h1 className="TitleFoodShowPart2First">Select  accessory to see his ditails...</h1>
<img className="ImgFoodShowPart2First" src={imge2} alt="" />
<div className="addContainer">
    {count.map((e)=>{return  <button onClick={()=>{setShowPoup(true)}} className="AddFood"><p className="FoodCount">{e.count}</p> add accessory</button> })}

</div>
       </div>
       {
            showPoup && <Accessory_add_new setShowPoup={setShowPoup}/>
        }

       </>
    )
}