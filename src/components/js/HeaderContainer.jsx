import axios from "axios";
import { useEffect, useState } from "react";
import Cookies from "universal-cookie";
import Header from "./HeaderHome";
import Profile from "../../pop-up/js/profile";
export default function HeaderContainer(){
    const [headers , setHeader] = useState([])
    const cookie = new Cookies('');
    const token = cookie.get('Barer');
    const [showPoup , setShowPop] = useState(false);
   useEffect(()=>{
       axios.get('http://192.168.101.124:8000/api/web/home/current ',{
            headers:{
                Accept:"*/*",
                Authorization: "Bearer " + token
            },
        })
        .then((data)=>setHeader([data.data]))
        .catch((err)=>console.log(err))
        
    },[]);
    
    return(
     <div>
      { headers.map(( e  , key)=>{
                return <Header setShowPop={setShowPop} props={e}   key={key} />
            })}
            {showPoup && <Profile setShowPop={setShowPop}/>}
     </div>
    
    )
}