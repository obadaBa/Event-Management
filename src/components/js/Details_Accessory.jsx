import { LiaAudioDescriptionSolid } from "react-icons/lia";
import { FaHashtag } from "react-icons/fa";
import { BsPersonVcardFill } from "react-icons/bs";
import { FaCoins } from "react-icons/fa6";
import { useContext, useEffect, useState } from "react";
import ViewDetails from "./View_Details";
import Cookies from "universal-cookie";
import { Admen } from "../../context/context";
import axios from "axios";
import EditAccessory from "./Edit_Accessory";
export default function DetailsAccessory(){
  const {govrnate } = useContext(Admen);
    const{accessoryId} = useContext(Admen);
    const cookie = new Cookies('');
    const token = cookie.get('Barer');
    const [view,setView] = useState([]);
    useEffect(()=>{
        axios.post('http://192.168.101.124:8000/api/get/accessories/details',{
            accessory_id : accessoryId,
            warehouse : govrnate
        },{headers:{
            Accept: "*/*",
            Authorization: "Bearer " + token
        }}).then((data)=>{setView([data.data])})
        .catch((err)=>{console.log(err)})
    },[govrnate,accessoryId])
    const [edit,setEdit]= useState(true)
    return(
        <>
        {
            edit?
          view.map((e)=>{
        return <ViewDetails  data={e} setEdit={setEdit}/>
         })
      

      :

       <EditAccessory setEdit={setEdit} />
}
      </>
    )
}