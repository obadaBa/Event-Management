/* import imge from '../../Asset/cartoon3.jpg' */
import { useContext } from "react";
import { useState } from "react";
import { GiLightBulb } from "react-icons/gi";
import { Admen } from "../../context/context";
export default function Host({data , setShwowhost }){
    const {id ,setId} = useContext(Admen)
    console.log(id)
    function ide(){
        setId(`${data.host_id}`);
    }
    return(
      <div className="Host" onClick={ide}>
       { }
          <div  onClick={()=>{setShwowhost({
            show : true,
             
        }) } }>
                    <img className="ImgHost" src={data.picture} alt="" />
                    <p className="NameHost">{data.name}</p>
                    <p className="DescHost"> <GiLightBulb style={{color:"gold",fontSize:"30px"}} />{data.recommended_for}</p>
                </div>
      </div>
    )
}