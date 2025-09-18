import { MdArrowBackIosNew } from "react-icons/md";
import Userapi from "../pop-components/Userapi";
import { useContext, useEffect, useState } from "react";
import axios from "axios";
import { Admen } from "../../context/context";
import Cookies from "universal-cookie";
export default function UserDetals({setShowUserDetals}){
    const {idUser} = useContext(Admen);
    const cookie = new Cookies('');
    const token = cookie.get('Barer');
    const [showErr , setshowErr] = useState(false);
    const [err , setErr] = useState('');
    const [sucssese , setSucsses] = useState('');
    const [showSucsses ,setShowSucsses ] = useState(false);
    const [showUserDetals ,setShowUserDetals1]=useState([]);
useEffect(()=>{
    axios.get(`http://192.168.101.124:8000/api/web/home/statistic/download/profile/${idUser}`,{
        headers:{
            Accept: "*/*",
            Authorization: "Bearer " + token
        }
    }).then((data)=>{setShowUserDetals1([data.data]);
        
    })
    .catch((err)=>console.log(err))
},[token,idUser])
    return(
        <div className="UserDetalsContainer">
        <div className="ContentUserDetals">
            <div className="TitleDownloadContainer">
            <div className="TitleDownload">
           <div className="backIconDownUser " onClick={()=>setShowUserDetals(false)}>
           <MdArrowBackIosNew/>
           </div>   
            <h1 className="TitletextDown">Application download</h1>
            </div>
            <div className="DownloadLine" ></div>
            </div>
        

            <div className="bodyUserDet">
                {showUserDetals.map((e,index)=>{
                 return   <Userapi  data={e} setshowErr={setshowErr}  setErr={setErr} setSucsses={setSucsses} setShowSucsses={setShowSucsses} />
                })}
              
                  
            </div>
             {/* show error */}
             {  <span style={{opacity:showErr? 2 : 0,transition:'opacity 2s ease-in-out'}} className='blockErr'>
            <i  style={{marginLeft:"10px",marginRight:"10px"}} className="fa-solid fa-triangle-exclamation"></i> {err}</span>}
             
             {/* ******************************************** */}

               {/* show error */}
               
               {  <span style={{opacity:showSucsses? 2 : 0,transition:'opacity 2s ease-in-out'}} className='blocksucsses'>
            <i  style={{marginLeft:"10px",marginRight:"10px"}} className="fa-solid fa-triangle-exclamation"></i> {sucssese}</span>}
             
             {/* ******************************************** */}

            </div>
            </div>
    )
}