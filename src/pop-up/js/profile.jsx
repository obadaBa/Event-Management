import { FaCamera } from "react-icons/fa";
import { MdArrowBackIosNew } from "react-icons/md";
import { PiWarningDiamond } from "react-icons/pi";
import { FaUserPen } from "react-icons/fa6";
import { TbReplaceFilled } from "react-icons/tb";
import { FaWallet } from "react-icons/fa6";
import { MdLibraryAdd } from "react-icons/md";
import Profilegen from "../pop-components/profile_gen";
import Profile_wallet from "../pop-components/profile_wallet";
import Profile_update from "../pop-components/profile_update";
import { useState } from "react";
import Profile_add from "../pop-components/profile_add";
import { IoLogOutOutline } from "react-icons/io5";

//components
/* import Profile_add from './profile_add';
import Profile_update from './profile_update';
import Profile_wallet from './profile_wallet'; */


export default function Profile({ setShowPop }) {
  const [viewContnt , setViewContnt] = useState(1)
  const [err, setErr] = useState(null);
  const [showErr , setshowErr] = useState(false);
  const [sucses , setSucses] = useState('')
  const [showSucses , setShowSucses] = useState(false);


  return (
    <div className="ProfilContainer">
    <div className="profile">
      <div className="profile_header">
        <button type="button" className="profile_header_back_btn">
          <MdArrowBackIosNew onClick={()=>setShowPop(false)} size="2rem" />
        </button>
        <h2 className="profile_header_h2">Your Profile</h2>
        
      </div>
      {  <span style={{opacity:showErr? 2 : 0,transition:'opacity 2s ease-in-out'}} className='Erradd'>
      <i  style={{marginLeft:"10px",marginRight:"10px"}} className="fa-solid fa-triangle-exclamation"></i> {err}</span>}


       {  <span style={{opacity:showSucses? 2 : 0,transition:'opacity 2s ease-in-out'}} className='greenProfile'>
            <i  style={{marginLeft:"10px",marginRight:"10px"}} className="fa-solid fa-triangle-exclamation"></i> {sucses}</span>}
             
             {/* ******************************************** */}

      <div className="profile_body">
      <div className="profile_side">
      <button onClick={()=>setViewContnt(1)} type="button" className="profile_side_btn" style={{color: '#F8BD19' , border: 'solid #F8BD19' }}>
      <FaUserPen size="2.2rem"/>
      </button>
      <button onClick={()=>setViewContnt(2)} type="button" className="profile_side_btn" style={{color: '#F25427' , border: 'solid #F25427'}}>
      <TbReplaceFilled size="2.2rem"/>
      </button>
      <button onClick={()=>setViewContnt(3)} type="button" className="profile_side_btn" style={{color: '#A71E4A' , border: 'solid #A71E4A'}}>
      <MdLibraryAdd size="2.2rem"/>
      </button>
      <button onClick={()=>setViewContnt(4)} type="button" className="profile_side_btn" style={{color: '#7D3696' , border: 'solid #7D3696'}}>
      <FaWallet size="2rem"/>
      </button>
      </div>
      {
      viewContnt == 1 &&   <Profilegen setErr={setErr} setshowErr={setshowErr}  setSucses={setSucses}    setShowSucses={setShowSucses}/> 
      
      }
{
  viewContnt == 2 &&     <Profile_update setErr={setErr} setshowErr={setshowErr}  setSucses={setSucses}    setShowSucses={setShowSucses}/>
}
{
  viewContnt == 3 &&    <Profile_add setErr={setErr} setshowErr={setshowErr}  setSucses={setSucses}    setShowSucses={setShowSucses}/>
}

{
  viewContnt == 4 &&  <Profile_wallet setErr={setErr} setshowErr={setshowErr}  setSucses={setSucses}    setShowSucses={setShowSucses}/>
}
   
      
      </div>
    </div>
    </div>
  );
}
