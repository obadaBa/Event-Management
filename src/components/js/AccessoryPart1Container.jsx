import { GiSofa } from "react-icons/gi";
import { IoChevronBackSharp } from "react-icons/io5";
import { FaHandsPraying } from "react-icons/fa6";
import { PiGuitarFill } from "react-icons/pi";
import { GiBedLamp } from "react-icons/gi";
import { LuCable } from "react-icons/lu";
import { BsSpeakerFill } from "react-icons/bs";
import { GiHeartNecklace } from "react-icons/gi";
import AccessoryCard from "./AccessoryCard";
import { useContext, useEffect, useState } from "react";
import axios from "axios";
import Cookies from "universal-cookie";
import { Admen } from "../../context/context";
import { useNavigate } from "react-router-dom";
export default function AccessoryPart1Container({setFirstShow}){
  const cookie = new Cookies('');
  const token = cookie.get('Barer');
  const[card,setCard] = useState([]);
  const[number,setNumber]=useState(0);
  const { govrnate,   setGovrnate} = useContext(Admen);
  const {edaad } = useContext(Admen);
  const {del } = useContext(Admen);
  const handleChange = (e)=>{
    setGovrnate(e.target.value);
}
  
   useEffect(()=>{
    axios.get(`http://192.168.101.124:8000/api/get/accessories/by/category/${number}/${govrnate}`,{
      headers:{
        Accept: "*/*",
        Authorization: "Bearer " + token
      }
    }).then((data)=>{setCard(data.data)

    }).catch((err)=>{console.log(err)})
   },[number, edaad , del , govrnate ])
   const nav = useNavigate();
      return(
        <div className="FoodShowPart1">
    <div className="AccessoryShowHeader">
     <IoChevronBackSharp onClick={()=>{nav(-1)}} className="BackSharpAccessory" />
     <h1>Accessory</h1>
    <select className="GovrnateSelect" name="Govrnate" id="" onChange={handleChange}>
      <option value="1">Damascus</option>
      <option value="2">Homs</option>
      <option value="3">Tartus</option>
      <option value="4">Aleppo</option>
      <option value="5">Suwayda</option>
      <option value="6">Daraa</option>
      <option value="7">Raqqa</option>
    </select>
     </div>
     <div className="LineHeaderLocationsShow"></div>
     <div className="bodypart1">
     <div className="navDrinkShow">

     <div onClick={()=>{setNumber(0)}} className="ContainerIcon1 ml10accessory">
      <p className="contentIcon" >all</p>
     </div>

         <div onClick={()=>{setNumber(1)}} className="ContainerDrinkIcon1">
         <GiHeartNecklace className="contentIconFood"/>
         </div>

         <div onClick={()=>{setNumber(2)}} className="ContainerFoodIcon2">
         <GiSofa  className="IconSolidFood1" />
         </div>

         <div onClick={()=>{setNumber(3)}} className="ContainerFoodIcon3">
         <FaHandsPraying className="IconSolidFood2" />
         </div>
         
         <div onClick={()=>{setNumber(4)}} className="ContainerFoodIcon4">
         <PiGuitarFill  className="IconSolidFood3"/>
         </div>

         <div onClick={()=>{setNumber(5)}} className="ContainerFoodIcon5">
         <LuCable  className="IconSolidFood4"/>
         </div>

         <div onClick={()=>{setNumber(6)}} className="ContainerFoodIcon6">
         <GiBedLamp  className="IconSolidFood5"/>
         </div>

         <div onClick={()=>{setNumber(7)}} className="ContainerFoodIcon7">
         <BsSpeakerFill className="IconSolidFood6"/>
         </div>   
     </div>
     
     <div className="InformationShowCardScrollAccessory">
      {card.map((e)=>{
        return   <AccessoryCard data={e} setFirstShow={setFirstShow}/>
      })}
     </div>
     </div>
    </div>
      )
    
}