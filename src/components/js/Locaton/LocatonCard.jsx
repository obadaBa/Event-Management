import { IoIosTimer } from "react-icons/io";
import { RiGroupLine } from "react-icons/ri";
import { FaCamera } from "react-icons/fa";
import { GrMapLocation } from "react-icons/gr";
import imge from '../../../Asset/1721479708261.jpeg'
import { useContext, useState } from "react";
import { Admen } from "../../../context/context";
import Cookies from "universal-cookie";
import axios from "axios";
export default function LocatonCard({setFirstShowLocation , data}){
 const{locationId , setLocationId}=useContext(Admen);
 const cookie = new Cookies('');
 const token = cookie.get('Barer');
    function clickCard(){
      setFirstShowLocation(false);
        setLocationId(data.id)
      }
      async function update(file) {
        const formDta = new FormData();
        formDta.append('location_id',locationId)
        formDta.append('logo' , file)
        try{
          await axios.post('http://192.168.101.124:8000/api/owner/locations/update-logo',formDta,{
headers:{
  Accept: "*/*",
  'Content-Type':'multipart/form-data' ,
  Authorization: "Bearer " + token
}
          })
        }catch(err){
          console.log(err)
        }
      }
    return(
        <div onClick={clickCard} className="InformationShowCard">
        <div className="InformationShowCardPart1">
            <p className="InformationShowCardTitle">{data.name}</p>
             <p className="InformationShowCardContnt"><GrMapLocation className="GrMapLocation" /> {data.governorate}</p>
             <p className="InformationShowCardContnt"><IoIosTimer className="GrMapLocation" /> Open time :<p className="TimeOpen"> {data.open_time}</p></p>
             <p className="InformationShowCardContnt"><IoIosTimer className="GrMapLocation" /> Closed time :<p className="TimeClosed"> {data.close_time}</p></p>
        </div>
        <div className="InformationShowCardPart2">
        <img className="ImghostShow" src={data.logo} alt="" />
        <div className="count"><p className="countContent"><RiGroupLine className="RiGroupLine" /> {data.capacity}</p></div>
        <div className=" mrl40">
        <input type="file" name="drink-image" id={data.id} style={{
            display: 'none'
            
          }}
          onChange={(e)=>update(e.target.files[0])}
          
          />
          <label htmlFor={data.id}>
          <FaCamera />

          </label>
          </div>
        </div>
      </div>
    )
}