import { MdArrowBackIosNew } from "react-icons/md";
import HostButn from "../pop-components/hostbutn";
import { useContext, useEffect, useState } from "react";
import axios from "axios";
import { Admen } from "../../context/context";
import Cookies from "universal-cookie";
import LodingScreen from "../../components/laoding/laoding";
import HostComent from "../pop-components/HostComent";

export default function HostDetals({setShwowhost}){
    const[loading , setLoading] =useState(false);
    const[locationName , setLocationName]=useState([])
    const [reat , setReat] = useState([]);
    const[active , setActive ] = useState(null)
    const cookie = new Cookies('');
  const token = cookie.get('Barer');
    const {id } = useContext(Admen)
    useEffect(()=>{
        setLoading(true)
        axios.get(`http://192.168.101.124:8000/api/web/home/statistic/hosts/locations/${id}`,{
            headers:{
                Accept: "*/*",
        Authorization: "Bearer " + token
            }
        }).then((data)=>{setLocationName(data.data);
            setActive(data.data[0].location_id);
            setLoading(false)})
            .catch((err)=>console.log(err),setLoading(false))
    },[])
    useEffect(()=>{
        axios.get(`http://192.168.101.124:8000/api/web/home/statistic/hosts/locations/feedbacks/${active}`,{
            headers:{
                Accept: "*/*",
        Authorization: "Bearer " + token
            }

        })
        .then((data)=>setReat(data.data))
        .catch((err)=>console.log(err))
    }
    ,[active])

    return(
        <div className="FeedbackContainer">
        <div className="ContentFeedback">
            <div className="TitleFeedbackContainer">
            <div className="TitleFeed">
           <div className="backIcon " onClick={()=>setShwowhost(false)}>
           <MdArrowBackIosNew/>
           </div>   
            <h1 className="Titletext">FeedBacks Counts</h1>
            </div>
            <div className="FeedLine" ></div>
            </div>
            <div className="boadyHost">
             <>
            
            <div className="buttonsUser">
            {loading && <LodingScreen/>}
                {locationName.map((e)=>{
                  
             return <HostButn data={e} index={e.location_id} setActive={setActive} active={active} /> 
                })}
                  {console.log('aaa',active)}
                </div>
                </>
                    <div className="Line"></div>
            <div className="GroupDetals2">
                {reat.map((e,index)=>{
                    return  <HostComent data={e}/>
                })}
              
              
            </div>
            </div>
        </div>
        </div>
    )
}