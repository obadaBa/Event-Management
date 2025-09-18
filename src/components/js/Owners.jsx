import axios from "axios";
import { useEffect, useState } from "react";
import Cookies from "universal-cookie";

export default function Owners({data}){
  const[ owners , setOwners] =useState([])
  const cookie = new Cookies('');
  const token = cookie.get('Barer');
useEffect(()=>{
  axios.get('http://192.168.101.124:8000/api/web/home/owners',{
      headers:{
          Accept:"*/*",
          Authorization: "Bearer " + token
      }
  })
  .then((data)=>setOwners(data.data))
  .catch((err)=>console.log(err))
},[])
const showImg = owners.map((e,index)=>(
  <img className="OwnersImg" src={e.profile_picture} alt="" key={index} />
))
    return(
        <div className="Owners">
              <p className="OwnersTitle">Owners</p>  
              <div className="ImgesOwn">
                {showImg}
              </div>
                </div>
    )
}