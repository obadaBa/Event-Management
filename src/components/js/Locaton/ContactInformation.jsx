import { useContext, useEffect, useState } from "react";
import ContactInformationContainer from "./ContactInformationContainer";
import axios from "axios";
import Cookies from "universal-cookie";
import { Admen } from "../../../context/context";
export default function ContactInformation({setErr , setshowErr , setSucses  , setShowSucses}){
    const{locationId } = useContext(Admen);
    const{firstShow,setFirstShow} = useContext(Admen);
    const{delet1 , setDelet1}= useContext(Admen);
    const{showPoup, setShowPoup} = useContext(Admen)
    const cookie = new Cookies('');
    const token = cookie.get('Barer');
    const [contact, setContact] = useState([]);
    const [maintenace, setMaintenace] = useState(true);
   
    useEffect(() => {
        const savedState = localStorage.getItem(`maintenaceeClick_${locationId} `);
        if (savedState !== null) {
            setMaintenace(JSON.parse(savedState));
        }
    }, [`maintenaceeClick_${locationId} `]);
   
    useEffect(()=>{
        axios.get(`http://192.168.101.124:8000/api/get/location/ContactInformation/${locationId}`,
            {headers:{
                Accept: "*/*",
            Authorization: "Bearer " + token
            }}
        ).then((data)=>{setContact([data.data])})
        .catch((err)=>{console.log(err)})
    },[locationId]);

    async function delet() {
        try{
      let res = await axios.delete(`http://192.168.101.124:8000/api/delete/location/${locationId}`,{
            headers:{
              Accept: "*/*",
                  Authorization: "Bearer " + token
            }
          });
          setDelet1(delet1+1);
          setFirstShow(true);
          console.log(firstShow)
          console.log(res);
          setSucses(res.data.message);
          setShowSucses(true);
          setTimeout(() => {
              setShowSucses(false);

          }, 6000);
        }catch(err){
        console.log(err);
        setErr(err.response.data.error)
        setshowErr(true)
        setTimeout(()=>{
          setshowErr(false);
          
         },6000);
        
        }
       
        
      }
      async function maintenacee(){
        try{
    await axios.get(`http://192.168.101.124:8000/api/edit/location/Maintenance/${locationId}`,{
        headers:{
            Accept: "*/*",
            Authorization: "Bearer " + token
        }
    });
        setMaintenace(false);
        localStorage.setItem(`maintenaceeClick_${locationId} `, JSON.stringify(false));
        setFirstShow(true);
        }catch(err){
          console.log(err);
        }
      }

      async function service(){
        try{
    await axios.get(`http://192.168.101.124:8000/api/edit/location/Service/${locationId}`,{
        headers:{
            Accept: "*/*",
            Authorization: "Bearer " + token
        }
    });
        setMaintenace(true);
        localStorage.setItem(`maintenaceeClick_${locationId} `, JSON.stringify(true));
        /* setFirstShow(true); */
        }catch(err){
          console.log(err);
          if(err.response.status=== 422){
            setMaintenace(true);
          }
        }
      }
    return(
        <div className="ContactInformation">
            {contact.map((e)=>{return  <ContactInformationContainer data={e}/>})}
              
              <div className="btns">
              <button onClick={delet} className="BtnControll red"> delete</button>
              { maintenace?
                <button onClick={maintenacee} className="BtnControll gerrn"> maintenace</button>
            :
             <button onClick={service} className="BtnControll gerrn"> service</button>
            }
              <button onClick={()=> setShowPoup(true)} className="BtnControll add"> add location</button>
              </div>
            </div>
    )
}