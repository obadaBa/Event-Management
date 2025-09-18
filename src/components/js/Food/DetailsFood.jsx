
import { useContext, useEffect, useState } from "react";
import ViewFoodDetails from "./ViewFoodDetails";
import Cookies from "universal-cookie";
import { Admen } from "../../../context/context";
import axios from "axios";
import EditDetailsFood from "./EditDetailsFood";
export default function DetailsFood(){
    const[editFood, setEditFood] = useState(true);
    const cookie = new Cookies('');
    const token = cookie.get('Barer');
    const [view,setView] = useState([]);
    const{foodId}= useContext(Admen);
    useEffect(()=>{
        axios.get(`http://192.168.101.124:8000/api/get/food/details/${foodId}`,{headers:{
            Accept: "*/*",
            Authorization: "Bearer " + token
        }}).then((data)=>{setView([data.data])})
        .catch((err)=>{console.log(err)})
    },[foodId])
    return(
        <>
        {
            editFood?
            view.map((e)=>{ return  <ViewFoodDetails setEditFood={setEditFood} data={e}/> })
      
:

    <EditDetailsFood setEditFood={setEditFood}/>


}
            </>
    )
}