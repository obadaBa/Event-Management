import { useContext, useEffect, useState } from "react";
import GeneralAccessory from "./General_Accessory";
import axios from "axios";
import Cookies from "universal-cookie";
import { Admen } from "../../context/context";
export default function GeneralAccessoryContainer(){
    const cookie = new Cookies('');
    const token = cookie.get('Barer');
    const [general , setGeneral] = useState([]);
    const {govrnate } = useContext(Admen);
    const{accessoryId} = useContext(Admen);
    useEffect(()=>{
        axios.post('http://192.168.101.124:8000/api/get/accessories/general',{
            accessory_id : accessoryId,
            warehouse : govrnate
        },{headers:{
            Accept: "*/*",
            Authorization: "Bearer " + token
        }}).then((data)=>{setGeneral([data.data])})
        .catch((err)=>{console.log(err)});
    },[govrnate,accessoryId])
    return<>
    {general.map((e)=>{
 return  <GeneralAccessory data={e}/>
    })}
    </>
     
       
    
}