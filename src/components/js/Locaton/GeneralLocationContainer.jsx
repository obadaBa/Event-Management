import Cookies from "universal-cookie";
import Generalocation from "./Generalocation";
import { useContext, useEffect, useState } from "react";
import { Admen } from "../../../context/context";
import axios from "axios";
export default function GeneralLocationContainer(){
    const cookie = new Cookies('');
    const token = cookie.get('Barer');
    const [general , setGeneral] = useState([]);
    const{locationId }=useContext(Admen);
    useEffect(()=>{
        axios.get(`http://192.168.101.124:8000/api/get/location/general/${locationId}`,
            {headers:{
            Accept: "*/*",
            Authorization: "Bearer " + token
        }}).then((data)=>{setGeneral([data.data])})
        .catch((err)=>{console.log(err)});
    },[ locationId ])
    return(
        <>
        {general.map((e)=>{return  <Generalocation data={e}/> })}
       
        </>
    )
}