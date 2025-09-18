import { useContext } from "react";
import { Admen } from "../../context/context";
export default function  User({data , setShowUserDetals}){
   const { setIdUser} = useContext(Admen);
    return(
        <div className="UserContainer">
        <img className="ImgUser" src={data.profile_picture} alt="" />
        <div className="UserName&EmailContainer" >
         <p className="UserName">{data.name}</p>
         <p className="UserEmail"> <i style={{marginRight:"10px"}} className="fa-sharp fa-solid fa-envelope"></i>{data.email}</p>
        <div style={{height:"20px"}}></div>
        </div>
        <button className="btmUser" onClick={()=>{setShowUserDetals(true);
        setIdUser(data.user_id)

        }}>OPEN</button>
         </div>
    )
}