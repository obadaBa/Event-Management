import { MdArrowBackIosNew } from "react-icons/md";
import Host from "../pop-components/Host";
import { useEffect, useState } from "react";
import axios from "axios";
import Cookies from "universal-cookie";
import HostDetals from "./HostDetals";
export default function Feedbacks({setShowpop}){
    const cookie = new Cookies('');
    const token = cookie.get('Barer');
    const [host , setHost] = useState([])
    const [showhost , setShwowhost] = useState({
        show : false,
      
    });
    useEffect(()=>{
     axios.get('http://192.168.101.124:8000/api/web/home/statistic/hosts',{
        headers:{
            Accept: "*/*",
            Authorization: "Bearer " + token
        }
     }).then((data)=>setHost(data.data))
     .catch((err)=>console.log(err))
    },[])
    return(
        <div className="FeedbackContainer">
        <div className="ContentFeedback">
            <div className="TitleFeedbackContainer">
            <div className="TitleFeed">
           <div className="backIcon " onClick={()=>setShowpop(false)}>
           <MdArrowBackIosNew/>
           </div>   
            <h1 className="Titletext">FeedBacks Counts</h1>
            </div>
            <div className="FeedLine" ></div>
            </div>
            <h1 className="descriptionFed" >Select host to view feedbacks related it :</h1>
            <div className="GroupFeed3">
           

             {host.map((e , index)=>{
                return <Host data={e} setShwowhost={setShwowhost} />
             })}  
             {showhost.show && <HostDetals setShwowhost={setShwowhost}/>}
             
            </div>
        </div>
        </div>
    )
}