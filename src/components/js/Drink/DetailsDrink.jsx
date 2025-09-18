
import { useContext, useEffect, useState } from "react";
import ViewDrinkDetails from "./ViewDrinkDetails";
import axios from "axios";
import Cookies from "universal-cookie";
import { Admen } from "../../../context/context";
import EdaitDetails from "./EditDetails";
export default function DetailsDrink(){
    const cookie = new Cookies('');
    const token = cookie.get('Barer');
    const [view,setView] = useState([]);
    const[editDrink,setEditDrink] = useState(true)
    const{drinkId } = useContext(Admen);
    useEffect(()=>{
        axios.get(`http://192.168.101.124:8000/api/get/drinks/details/${drinkId}`,{headers:{
            Accept: "*/*",
            Authorization: "Bearer " + token
        }}).then((data)=>{setView([data.data])})
        .catch((err)=>{console.log(err)})
    },[drinkId])
    return(
       <>
       {
            editDrink  ?
            view.map((e)=>{
                return   <ViewDrinkDetails setEditDrink={setEditDrink} data={e}/>
            })
            
         
          
          :
         

          <EdaitDetails setEdit={setEditDrink}/>

        }
       </>
        
    )
}