import { FaCoins } from "react-icons/fa6";
import { BiCategory } from "react-icons/bi";
import { FaCamera } from "react-icons/fa";
import { useState } from "react";
import { useContext } from "react";
import { Admen } from "../../context/context";
import axios from "axios";
import Cookies from "universal-cookie";
export default function AccessoryCard({ setFirstShow , data }){
 const{accessoryId,setAccessoryId} = useContext(Admen);
 const cookie = new Cookies('');
 const token = cookie.get('Barer');
    function clickCard(){
        setFirstShow(false);
        setAccessoryId(data.id)
      }
      console.log(accessoryId)
      async function update(file) {
        const formDta = new FormData();
        formDta.append('accessory_id',accessoryId)
        formDta.append('picture' , file)
        try{
          await axios.post('http://192.168.101.124:8000/api/owner/accessories/update-picture',formDta,{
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
        <div onClick={clickCard} className="InformationShowCardDrink">
     <div className="InformationShowCarDrinkPart1">
         <p className="InformationShowCardTitleDrink">{data.name}</p>
          <p className="InformationShowCardContntDrink"><FaCoins className="GrMapLocation" /> {data.price} </p>
          <p className="InformationShowCardContntDrink"><BiCategory className="GrMapLocation" /> {data.accessory_category} </p>
     </div>
     <div className="InformationShowCardDrinkPart2">
     <img className="ImgFoodShow" src={data.picture} alt="" />
     <div className=" mrl40Food">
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