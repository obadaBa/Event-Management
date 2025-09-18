import Cookies from "universal-cookie";
import GeneralDrink from "./GeneralDrink";
import { useContext, useEffect, useState } from "react";
import { Admen } from "../../../context/context";
import axios from "axios";
export default function GeneralDrinkContainer(){
    const cookie = new Cookies('');
    const token = cookie.get('Barer');
    const [general , setGeneral] = useState([]);
    const{drinkId } = useContext(Admen);
    useEffect(()=>{
        axios.get(`http://192.168.101.124:8000/api/get/drinks/general/${drinkId}`,
            {headers:{
            Accept: "*/*",
            Authorization: "Bearer " + token
        }}).then((data)=>{setGeneral([data.data])})
        .catch((err)=>{console.log(err)});
    },[ drinkId ])
    return(
        <>
        {general.map((e)=> { return <GeneralDrink data={e} />})}
        </>
        
    )
}