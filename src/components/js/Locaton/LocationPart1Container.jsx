import { BiSolidDish } from "react-icons/bi";
import { IoChevronBackSharp } from "react-icons/io5";
import { GiCoffeeBeans } from "react-icons/gi";
import { BiDrink } from "react-icons/bi";
import { FaMasksTheater } from "react-icons/fa6";
import { FaFortAwesome } from "react-icons/fa6";
import { PiParkFill } from "react-icons/pi";
import { PiCourtBasketball } from "react-icons/pi";
import LocatonCard from "./LocatonCard";
import { useContext, useEffect, useState } from "react";
import axios from "axios";
import Cookies from "universal-cookie";
import { Admen } from "../../../context/context";
import { useNavigate } from "react-router-dom";
export default function LocationPart1Container({setFirstShowLocation , err , showErr ,sucssese , showSucsses}){
  const cookie = new Cookies('');
    const token = cookie.get('Barer');
  const[card,setCard] = useState([]);
  const[number,setNumber]=useState(0);
  const{delet1 }= useContext(Admen);
  const nav = useNavigate();
  const[click1 , setClick1] = useState(true);
  const[click2 , setClick2] = useState(false);
  const[click3 , setClick3] = useState(false);
  const[click4 , setClick4] = useState(false);
  const[click5 , setClick5] = useState(false);
  const[click6 , setClick6] = useState(false);
  const[click7 , setClick7] = useState(false);
  const[click8 , setClick8] = useState(false);
  function ocClick1(){
    setNumber(0)
    setClick1(true)
    setClick2(false)
    setClick3(false)
    setClick4(false)
    setClick5(false)
    setClick6(false)
    setClick7(false)
    setClick8(false)
  }
  function ocClick2(){
    setNumber(1)
    setClick1(false)
    setClick2(true)
    setClick3(false)
    setClick4(false)
    setClick5(false)
    setClick6(false)
    setClick7(false)
    setClick8(false)
  }
  function ocClick3(){
    setNumber(2)
    setClick1(false)
    setClick2(false)
    setClick3(true)
    setClick4(false)
    setClick5(false)
    setClick6(false)
    setClick7(false)
    setClick8(false)
  }
  function ocClick4(){
    setNumber(3)
    setClick1(false)
    setClick2(false)
    setClick3(false)
    setClick4(true)
    setClick5(false)
    setClick6(false)
    setClick7(false)
    setClick8(false)
  }
  function ocClick5(){
    setNumber(4)
    setClick1(false)
    setClick2(false)
    setClick3(false)
    setClick4(false)
    setClick5(true)
    setClick6(false)
    setClick7(false)
    setClick8(false)
  }
  function ocClick6(){
    setNumber(5)
    setClick1(false)
    setClick2(false)
    setClick3(false)
    setClick4(false)
    setClick5(false)
    setClick6(true)
    setClick7(false)
    setClick8(false)
  }
  function ocClick7(){
    setNumber(6)
    setClick1(false)
    setClick2(false)
    setClick3(false)
    setClick4(false)
    setClick5(false)
    setClick6(false)
    setClick7(true)
    setClick8(false)
  }
  function ocClick8(){
    setNumber(7)
    setClick1(false)
    setClick2(false)
    setClick3(false)
    setClick4(false)
    setClick5(false)
    setClick6(false)
    setClick7(false)
    setClick8(true)
  }
  
  useEffect(()=>{
    axios.get(`http://192.168.101.124:8000/api/get/location/by/host/${number}`,{
      headers:{
        Accept: "*/*",
        Authorization: "Bearer " + token
      }
    }).then((data)=>{setCard(data.data)

    }).catch((error)=>{console.log(error)})
   },[ number , delet1])
    
    return(
        <div className="LocationsShowPart1">
          

             
            <div  className="LocationsShowHeader">
            <IoChevronBackSharp onClick={()=>{nav(-1)}} className="BackSharp" />
            <h1>Locations</h1>
            </div>
            <div className="LineHeaderLocationsShow"></div>
            <div className="bodypart1">
            <div className="navLocationsShow">
                <div onClick={ocClick1} className= {click1 ?'click1':'ContainerIcon1' }>
                    <p className="contentIcon" >all</p>
                </div>

                <div onClick={ocClick2} className= {click2 ?'click2':'ContainerIcon2' }>
                <BiSolidDish className="IconSolid1" />
                </div>

                <div onClick={ocClick3} className= {click3 ?'click3':'ContainerIcon3' }>
                <GiCoffeeBeans className="IconSolid2" />
                </div>
                
                <div onClick={ocClick4} className= {click4 ?'click4':'ContainerIcon4' }>
                <BiDrink  className="IconSolid3"/>
                </div>

                <div onClick={ocClick5} className= {click5 ?'click5':'ContainerIcon5' }>
                <FaFortAwesome  className="IconSolid4"/>
                </div>

                <div onClick={ocClick6} className= {click6 ?'click6':'ContainerIcon6' }>
                <FaMasksTheater  className="IconSolid5"/>
                </div>

                <div onClick={ocClick7} className= {click7 ?'click7':'ContainerIcon7' }>
                <PiParkFill  className="IconSolid6"/>
                </div>

                <div onClick={ocClick8} className= {click8 ?'click8':'ContainerIcon8' }>
                <PiCourtBasketball  className="IconSolid7"/>
                </div>
            </div>
            
            <div  className="InformationShowCardScroll">
              {card.map((e)=>{return <LocatonCard setFirstShowLocation={setFirstShowLocation} data={e}/> })}
           

            </div>
         
            </div>
            
           </div>
    )
}