import { FaHatCowboySide } from "react-icons/fa";
import { IoChevronBackSharp } from "react-icons/io5";
import { GiSteak } from "react-icons/gi";
import { PiShrimpFill } from "react-icons/pi";
import { GiFrenchFries } from "react-icons/gi";
import { MdRoomService } from "react-icons/md";
import { LuCroissant } from "react-icons/lu";
import { BsCake2Fill } from "react-icons/bs";
import { TbBowlSpoonFilled } from "react-icons/tb";
import { LuSalad } from "react-icons/lu";
import { GiNoodles } from "react-icons/gi";
import { GiCakeSlice } from "react-icons/gi";
import { IoIceCream } from "react-icons/io5";

import FoodCard from "./FoodCard";
import Cookies from "universal-cookie";
import { useContext, useEffect, useRef, useState } from "react";
import { Admen } from "../../../context/context";
import axios from "axios";
import { useNavigate } from "react-router-dom";
export default function FoodPart1Container({setFirstShowFood}){
    const cookie = new Cookies('');
    const token = cookie.get('Barer');
    const[card,setCard] = useState([]);
    const[number,setNumber]=useState(0);
    const{updatePhoto, setUpdatePhoto}= useContext(Admen);
    const{foodId , setFoodId}= useContext(Admen);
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
    const[click9 , setClick9] = useState(false);
    const[click10 , setClick10] = useState(false);
    const[click11 , setClick11] = useState(false);
    const[click12 , setClick12] = useState(false);
    const[click13 , setClick13] = useState(false);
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
        setClick9(false)
        setClick10(false)
        setClick11(false)
        setClick12(false)
        setClick13(false)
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
        setClick9(false)
        setClick10(false)
        setClick11(false)
        setClick12(false)
        setClick13(false)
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
        setClick9(false)
        setClick10(false)
        setClick11(false)
        setClick12(false)
        setClick13(false)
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
        setClick9(false)
        setClick10(false)
        setClick11(false)
        setClick12(false)
        setClick13(false)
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
        setClick9(false)
        setClick10(false)
        setClick11(false)
        setClick12(false)
        setClick13(false)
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
        setClick9(false)
        setClick10(false)
        setClick11(false)
        setClick12(false)
        setClick13(false)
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
        setClick9(false)
        setClick10(false)
        setClick11(false)
        setClick12(false)
        setClick13(false)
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
        setClick9(false)
        setClick10(false)
        setClick11(false)
        setClick12(false)
        setClick13(false)
      }
      function ocClick9(){
        setNumber(8)
        setClick1(false)
        setClick2(false)
        setClick3(false)
        setClick4(false)
        setClick5(false)
        setClick6(false)
        setClick7(false)
        setClick8(false)
        setClick9(true)
        setClick10(false)
        setClick11(false)
        setClick12(false)
        setClick13(false)
      }
      function ocClick10(){
        setNumber(9)
        setClick1(false)
        setClick2(false)
        setClick3(false)
        setClick4(false)
        setClick5(false)
        setClick6(false)
        setClick7(false)
        setClick8(false)
        setClick9(false)
        setClick10(true)
        setClick11(false)
        setClick12(false)
        setClick13(false)
      }
      function ocClick11(){
        setNumber(10)
        setClick1(false)
        setClick2(false)
        setClick3(false)
        setClick4(false)
        setClick5(false)
        setClick6(false)
        setClick7(false)
        setClick8(false)
        setClick9(false)
        setClick10(false)
        setClick11(true)
        setClick12(false)
        setClick13(false)
      }
      function ocClick12(){
        setNumber(11)
        setClick1(false)
        setClick2(false)
        setClick3(false)
        setClick4(false)
        setClick5(false)
        setClick6(false)
        setClick7(false)
        setClick8(false)
        setClick9(false)
        setClick10(false)
        setClick11(false)
        setClick12(true)
        setClick13(false)
      }
      function ocClick13(){
        setNumber(11)
        setClick1(false)
        setClick2(false)
        setClick3(false)
        setClick4(false)
        setClick5(false)
        setClick6(false)
        setClick7(false)
        setClick8(false)
        setClick9(false)
        setClick10(false)
        setClick11(false)
        setClick12(false)
        setClick13(true)
      }
    useEffect(()=>{
        axios.get(`http://192.168.101.124:8000/api/get/food/by/category/${number}`,{
          headers:{
            Accept: "*/*",
            Authorization: "Bearer " + token
          }
        }).then((data)=>{setCard(data.data)
    
        }).catch((err)=>{console.log(err)})
       },[number ,dele , updatePhoto ,setFoodId  ])
    
    return(
        <div className="FoodShowPart1">
            <div className="FoodShowHeader">
            <IoChevronBackSharp onClick={()=>{nav(-1)}} className="BackSharp" />
            <h1>Food</h1>
            </div>
            <div className="LineHeaderLocationsShow"></div>
            <div className="bodypart1">
            <div className="navFoodShow">

            <div onClick={ocClick1} className={click1? 'clickF1' : 'ContainerFoodIcon1'}>
                    <p className="contentIcon" >all</p>
                </div>

                <div onClick={ocClick2} className={click2? 'clickF2' : 'ContainerFoodIcon1'}>
                <GiNoodles className="contentIconFood"/>
                </div>

                <div onClick={ocClick3} className={click3? 'clickF3' : 'ContainerFoodIcon2'}>
                <FaHatCowboySide className="IconSolidFood1" />
                </div>

                <div onClick={ocClick4} className={click4? 'clickF4' : 'ContainerFoodIcon3'}>
                <GiSteak className="IconSolidFood2" />
                </div>
                
                <div onClick={ocClick5} className={click5? 'clickF5' : 'ContainerFoodIcon4'}>
                <PiShrimpFill  className="IconSolidFood3"/>
                </div>

                <div onClick={ocClick6} className={click6? 'clickF6' : 'ContainerFoodIcon5'}>
                <MdRoomService  className="IconSolidFood4"/>
                </div>

                <div onClick={ocClick7} className={click7? 'clickF7' : 'ContainerFoodIcon6'}>
                <GiFrenchFries  className="IconSolidFood5"/>
                </div>

                <div onClick={ocClick8} className={click8? 'clickF8' : 'ContainerFoodIcon7'}>
                <LuCroissant className="IconSolidFood6"/>
                </div>

                <div onClick={ocClick9} className={click9? 'clickF9' : 'ContainerFoodIcon8'}>
                <TbBowlSpoonFilled  className="IconSolidFood7"/>
                </div>

                <div onClick={ocClick10} className={click10? 'clickF10' : 'ContainerFoodIcon9'}>
                <LuSalad  className="IconSolidFood8"/>
                </div>

                <div onClick={ocClick11} className={click11? 'clickF11' : 'ContainerFoodIcon10'}>
                <GiCakeSlice  className="IconSolidFood9"/>
                </div>

                <div onClick={ocClick12} className={click12? 'clickF12' : 'ContainerFoodIcon10'}>
                <IoIceCream  className="IconSolidFood10"/>
                </div>

                <div onClick={ocClick13} className={click13? 'clickF13' : 'ContainerFoodIcon12'}>
                <BsCake2Fill className="IconSolidFood11"/>
                </div>
               
                
            </div>
            
            <div  className="InformationShowCardScrollFood">
                {
                    card.map((e)=>{return <FoodCard setFirstShowFood={setFirstShowFood} data={e} 
                    setUpdatePhoto={setUpdatePhoto} updatePhoto={updatePhoto} 
                    
                    /> })
                }
            
            </div>
         
            </div>
            
           </div>
    )
}