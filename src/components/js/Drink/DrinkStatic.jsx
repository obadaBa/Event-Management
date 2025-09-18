
import axios from "axios";
import StaticDrinkContainer from "./StaticDrinkContainer";
import Cookies from "universal-cookie";
import { Admen } from "../../../context/context";
import { useContext, useEffect, useState } from "react";
export default function DrinkStatic({setShowPoup,setSucses  , setShowSucses , setErr , setshowErr}){
    const cookie = new Cookies('');
  const[ static1 , setStatic1] = useState([]);
        const token = cookie.get('Barer');
        const{drinkId } = useContext(Admen);
        const{firstShow,  setFirstShow}=useContext(Admen);
       const{dele , setDele}= useContext(Admen);
  useEffect(()=>{
    axios.get(`http://192.168.101.124:8000/api/owner/drinks/statistics/${drinkId}`,{
      headers:{
        Accept: "*/*",
            Authorization: "Bearer " + token
      }
    }).then((data)=>{setStatic1([data.data])})
    .catch((err)=>{console.log(err)})
  },[drinkId]);


  async function delet() {
    try{
  let res = await axios.delete(`http://192.168.101.124:8000/api/owner/drinks/${drinkId}`,{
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
            {
                static1.map((e)=>{ return  <StaticDrinkContainer data={e}/>})
            }
       <div style={{display:"flex" , width:"94%", marginTop:"20px"}}>
        <button onClick={delet} className="BtnControll red"> delete</button>
        <button onClick={()=>setShowPoup(true)} className="BtnControll add"> add drink</button>
        </div>
      </div>
     
    )
}