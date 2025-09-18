import { FaMugHot } from "react-icons/fa";
import { IoChevronBackSharp } from "react-icons/io5";
import { IoIosBeer } from "react-icons/io";
import { PiChampagneFill } from "react-icons/pi";
import { MdCoffeeMaker } from "react-icons/md";
import { FaMartiniGlassCitrus } from "react-icons/fa6";
import { GiHeartBottle } from "react-icons/gi";
import { FaWhiskeyGlass } from "react-icons/fa6";
import DrinkCard from "./DrinkCard";
import Cookies from "universal-cookie";
import { useContext, useEffect, useState } from "react";
import axios from "axios";
import { Admen } from "../../../context/context";
import { useNavigate } from "react-router-dom";
export default function DrinkPart1Container( {setFirstShowDrink}){
    const cookie = new Cookies('');
    const token = cookie.get('Barer');
    const[card,setCard] = useState([]);
    const[number,setNumber]=useState(0);
    const{ dele }= useContext(Admen);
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
        axios.get(`http://192.168.101.124:8000/api/get/drinks/by/category/${number}`,{
          headers:{
            Accept: "*/*",
            Authorization: "Bearer " + token
          }
        }).then((data)=>{setCard(data.data)
    
        }).catch((err)=>{console.log(err)})
       },[number,dele ])
    return(
        <div className="FoodShowPart1">
        <div className="FoodShowHeader">
        <IoChevronBackSharp onClick={()=>{nav(-1)}} className="BackSharp" />
        <h1>drinks</h1>
        </div>
        <div className="LineHeaderLocationsShow"></div>
        <div className="bodypart1">
        <div className="navDrinkShow">

               <div  onClick={ocClick1} className={click1? 'clickD1' : 'ContainerDrinkIcon1 '}>
                    <p className="contentIcon" >all</p>
                </div>

            <div style={{marginTop:'20px'}} onClick={ocClick2} className={click2? 'clickD1' : 'ContainerDrinkIcon1 '}>
            <FaWhiskeyGlass className="contentIconDrink"/>
            </div>
 
            <div  onClick={ocClick3} className={click3? 'clickD2' : 'ContainerDrinkIcon3 '}>
            <FaMugHot className="IconSolidDrink1" />
            </div>
 
            <div  onClick={ocClick4} className={click4? 'clickD3' : 'ContainerDrinkIcon4 '}>
            <IoIosBeer  className="IconSolidDrink2" />
            </div>
            
            <div  onClick={ocClick5} className={click5? 'clickD4' : 'ContainerDrinkIcon5 '}>
            <PiChampagneFill  className="IconSolidDrink3"/>
            </div>
 
            <div  onClick={ocClick6}className={click6? 'clickD5' : 'ContainerDrinkIcon6 '}>
            <FaMartiniGlassCitrus  className="IconSolidDrink4"/>
            </div>
 
            <div  onClick={ocClick7} className={click7? 'clickD7' : 'ContainerDrinkIcon7 '}>
            <MdCoffeeMaker  className="IconSolidDrink5"/>
            </div>
 
            <div  onClick={ocClick8} className={click8? 'clickD8' : 'ContainerDrinkIcon8 '}>
            <GiHeartBottle className="IconSolidDrink6"/>
            </div>   
        </div>
        
        <div className="InformationShowCardScroll">
            {card.map((e)=> {return <DrinkCard  data={e} setFirstShowDrink = {setFirstShowDrink}/>} )}
      
        </div>
     
        </div>
        
       </div> 
    )
}