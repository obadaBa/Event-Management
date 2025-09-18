import { useContext, useEffect, useState } from "react";
import AccessoryStaticeticContainer from "./AccessoryStatisticContainer";
import axios from "axios";
import Cookies from "universal-cookie";
import { Admen } from "../../context/context";
export default function StaticAccessory({setShowPoup , setErr , setshowErr , setSucses  , setShowSucses}){
  const cookie = new Cookies('');
  const[ static1 , setStatic1] = useState([]);
    const {del ,setDel} = useContext(Admen);
        const token = cookie.get('Barer');
        const{accessoryId} = useContext(Admen);
        const{setFirstShow}=useContext(Admen);
  useEffect(()=>{
    axios.get(`http://192.168.101.124:8000/api/owner/accessories/statistics/${accessoryId}`,{
      headers:{
        Accept: "*/*",
            Authorization: "Bearer " + token
      }
    }).then((data)=>{setStatic1([data.data])})
    .catch((err)=>{console.log(err)})
  },[accessoryId]);
  async function delet() {
    try{
  let res = await axios.delete(`http://192.168.101.124:8000/api/owner/accessories/${accessoryId}`,{
        headers:{
          Accept: "*/*",
              Authorization: "Bearer " + token
        }
      });
      setDel(del+1);
      setFirstShow(true);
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
            static1.map((e)=>{
              return <AccessoryStaticeticContainer data={e} />
            })
          }
         
         <div style={{display:"flex" , width:"94%", marginTop:"10px"}}>
         <button onClick={()=> delet()} className="BtnControll red"> delete</button>
         <button onClick={()=>setShowPoup(true)} className="BtnControll add"> add accessory </button>
         </div>
       </div>
     
    )
}