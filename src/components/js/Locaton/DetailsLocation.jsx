
import { useContext, useEffect, useState } from "react";
import ViewDetailsLocation from "./ViewDetailsLocation";
import Cookies from "universal-cookie";
import { Admen } from "../../../context/context";
import axios from "axios";
import EditDetailsLocation from "./EditDetailsLocation";
export default function  DetailsLocation(){
    const cookie = new Cookies('');
    const token = cookie.get('Barer');
    const [view,setView] = useState([]);
    const[editLocation , setEaitLocation] = useState(true);
    const{locationId } = useContext(Admen);
    useEffect(()=>{
        axios.get(`http://192.168.101.124:8000/api/get/location/details/${locationId}`
            ,{headers:{
            Accept: "*/*",
            Authorization: "Bearer " + token
        }}).then((data)=>{setView([data.data])})
        .catch((err)=>{console.log(err)})
    },[locationId])
    
    return(
        <>
        {
            editLocation ?
        view.map((e)=>{return <ViewDetailsLocation setEaitLocation={setEaitLocation} data={e}/> })
        

:

<EditDetailsLocation/>








}
      </>

    )
}