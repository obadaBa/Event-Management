import Cookies from "universal-cookie";
import Services from "./Service";
import { useEffect, useState } from "react";
import axios from "axios";
export default function ServiceContainer(){
const [service,setService] = useState([])
const cookie = new Cookies('');
  const token = cookie.get('Barer');
  useEffect(()=>{
    axios.get('http://192.168.101.124:8000/api/web/home/counts',{
        headers:{
            Accept:"*/*",
         Authorization: "Bearer "+ token 
        }
    })
    .then((data)=>setService(data.data))
    .catch((err)=>console.log(err))
  },[])
    return(
        <div>
            { service.map(( e  , key)=>{
                return <Services icon={key} line={key} data={e} border={key} />
            })}
        </div>
        
    )
}