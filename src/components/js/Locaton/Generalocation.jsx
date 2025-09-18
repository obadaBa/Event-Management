import { GrMapLocation } from "react-icons/gr";
import { TbRoute } from "react-icons/tb";
import { TbCurrentLocation } from "react-icons/tb";
import { FaCamera } from "react-icons/fa";
import { useState } from "react";
export default function Generalocation({data}){
    const [selected,setSlected] = useState(data.photo_1)
    return(
        <div className="GeneralInformatoinLocation">
             <div className="GeneralInformatoinLocationContentpart1">
             <p className="GeneralInformatoinLocationContentpart1Governote"> <GrMapLocation className="GrMapLocation sz" /> Governote :  <p className="mf">{data.governorate}</p></p>
             <p className="GeneralInformatoinLocationContentpart1Governote"> <TbRoute className="GrMapLocation sz" /> Address :  <p className="mf">{data.address}</p></p>
             <p className="GeneralInformatoinLocationContentpart1Governote"> <TbCurrentLocation className="GrMapLocation sz" /> Host :  <p className="mf">{data.host}</p></p>
             <div className="xp">
              <p  className="xpFlex" style={{display:"flex"}}>XP :  <p className="mf">{data.Xp}</p></p>

              <p  className="xpFlex" style={{display:"flex"}}>YP :  <p className="mf">{data.Yp}</p></p>
             </div>
             </div>
             <div className="lineGeneralInformatoinLocationContentpart1"></div>
             <div className="GeneralInformatoinLocationContentpart2">
              <section className="ImgNumber">
             <div onClick={()=>setSlected(data.photo_1)} className="Number">1</div>
             <div onClick={()=>setSlected(data.photo_2)} className="Number">2</div>
             <div onClick={()=>setSlected(data.photo_3)} className="Number">3</div>
              </section>
              <img className="ImghostShow2" src={selected} alt="" />
              <div className="Camera">
              <FaCamera />
              </div>
             </div>

            </div>
    )
}