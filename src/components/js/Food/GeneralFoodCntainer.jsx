import { GrMapLocation } from "react-icons/gr";
import { BiCategory } from "react-icons/bi";
import { useContext, useEffect, useState } from "react";
import Cookies from "universal-cookie";
import axios from "axios";
import { Admen } from "../../../context/context";
export default function GeneralFoodCntainer(){
    const cookie = new Cookies('');
    const token = cookie.get('Barer');
    const [general , setGeneral] = useState([]);
    const{foodId }= useContext(Admen);
    useEffect(()=>{
        axios.get(`http://192.168.101.124:8000/api/get/food/general/${foodId}`,
            {headers:{
            Accept: "*/*",
            Authorization: "Bearer " + token
        }}).then((data)=>{setGeneral([data.data])})
        .catch((err)=>{console.log(err)});
    },[ foodId ])
    return(
        <>
        {general.map((e)=>(
            <div className="GeneralInformatoinFood">
             <div className="GeneralInformatoinFoodContentpart1">
             <p className="GeneralInformatoinFoodContentpart1Governote"> <BiCategory className="GrMapLocation sz" /> Food Category :  <p className="mf">{e.food_category}</p></p>
             <p className="GeneralInformatoinFoodContentpart1Governote"> <GrMapLocation className="GrMapLocation sz" /> Country of origin :  <p className="mf"> {e.country_of_origin}</p></p>
             </div>
            </div>
        ))}
         
        </>
       
    )
}