import Cookies from "universal-cookie";
import StaticFoodContainer from "../Locaton/StaticFoodContainer";
import { useContext, useEffect, useState } from "react";
import { Admen } from "../../../context/context";
import axios from "axios";

export default function FoodStatic({setShowPoup , setErr , setshowErr , setSucses  , setShowSucses}){
    const cookie = new Cookies('');
    const[ static1 , setStatic1] = useState([]);
          const token = cookie.get('Barer');
          const{foodId }= useContext(Admen);
          const{firstShow,  setFirstShow}=useContext(Admen);
         const{dele , setDele}= useContext(Admen);
    useEffect(()=>{
      axios.get(`http://192.168.101.124:8000/api/owner/food/statistics/${foodId}`,{
        headers:{
          Accept: "*/*",
              Authorization: "Bearer " + token
        }
      }).then((data)=>{setStatic1([data.data])})
      .catch((err)=>{console.log(err)})
    },[foodId]);
  
  
    async function delet() {
      try{
    let res = await axios.delete(`http://192.168.101.124:8000/api/owner/food/${foodId}`,{
          headers:{
            Accept: "*/*",
                Authorization: "Bearer " + token
          }
        });
        setDele(dele+1);
        setFirstShow(true);
        console.log(firstShow)
        console.log(res);
        setSucses(res.data.message);
        setShowSucses(true);
        setTimeout(() => {
            setShowSucses(false);

        }, 6000);
      }catch(err){
      console.log(err);
      setErr(err.response.data.error)
      setshowErr(true)
      setTimeout(()=>{
        setshowErr(false);
        
       },6000);
      }
     
      
    }
    return(
        <div className="StaticInformationFood">
            {static1.map((e)=>{return <StaticFoodContainer data={e}/>})}
              
              <div style={{display:"flex" , width:"94%", marginTop:"10px"}}>
              <button onClick={delet} className="BtnControll red"> delete</button>
              <button onClick={()=>setShowPoup(true)} className="BtnControll add"> add Food</button>
              </div>
            </div>
    )
}