import axios from "axios";
import { useEffect } from "react"
import Home from "../pages/js/Home-page";


export default function GoogleCallBack(){
    useEffect(()=>{
        async  function GoogleCall(){
            try{
                let res2 = await axios.get('http://localhost:3000/auth/success?token=',{
                    headers:{
                        Accept:'*/*'
                    }
                });
             
          console.log(res2);
            }catch(error){
             ;
                console.log(error);
            }
        
            } 
            GoogleCall();
    },[])
    return(
        <div>
            <Home/>
        </div>
    )
  
}