import { MdOutlineBrowserUpdated } from "react-icons/md";
import { IoCubeOutline } from "react-icons/io5";
import { MdVerifiedUser } from "react-icons/md";
import { BsPersonCircle } from "react-icons/bs";
import { MdOutlineMailOutline } from "react-icons/md";
import { HiOutlinePhoneIncoming } from "react-icons/hi";
import { GrMapLocation } from "react-icons/gr";
import { FaBirthdayCake } from "react-icons/fa";
import { LiaTransgenderSolid } from "react-icons/lia";
import { MdOutlineRoundaboutLeft } from "react-icons/md";
import { useContext, useEffect, useState } from "react";
import { Admen } from "../../context/context";
import axios from "axios";
import Cookies from "universal-cookie";
const cookie = new Cookies('');
const token = cookie.get('Barer');
export default function Userapi({ data, setshowErr, setErr, setSucsses , setShowSucsses  }) {
    const { idUser } = useContext(Admen);
    console.log(idUser)
    const [blockClick, setBlockClick] = useState(true);
   
    useEffect(() => {
        const savedState = localStorage.getItem(`blockClick_${idUser} `);
        if (savedState !== null) {
            setBlockClick(JSON.parse(savedState));
        }
    }, [`blockClick_${idUser} `]);
   const[blockTime,setBlockTime]= useState(
'year');
const handleChange = (e)=>{
    setBlockTime(e.target.value);
}
console.log(blockTime)
    async function block() {
        try {
            let res1 = await axios.post(`http://192.168.101.124:8000/api/web/home/blockUser/${idUser}`, {
                duration: blockTime
            }, {
                headers: {
                    Accept: "*/*",
                    Authorization: "Bearer " + token
                }
            });
            setBlockClick(false);
            localStorage.setItem(`blockClick_${idUser} `, JSON.stringify(false));
            console.log(res1)
           // console.log(res1.data.data.message)
           setSucsses(res1.data.message);
                setShowSucsses(true);
                setTimeout(() => {
                    setShowSucsses(false);
    
                }, 6000);
            
        } catch (err) {
            if (err.response.status === 403) {
                setErr(err.response.data.error);
                setErr(err.response.data.message);
                setshowErr(true)
                setBlockClick(false)
            }
            setTimeout(() => {
                setshowErr(false);

            }, 6000);
            console.log(err)
        }
    }

    async function unBlock() {
        try {
            let res2 = await axios.get(`http://192.168.101.124:8000/api/web/home/unBlockUser/${idUser}`,
                {
                    headers: {
                        Accept: "*/*",
                        Authorization: "Bearer " + token
                    }
                })
            setBlockClick(true);
            localStorage.setItem(`blockClick_${idUser} `, JSON.stringify(true));
            console.log(res2)
            setSucsses(res2.data.message);
            setShowSucsses(true);
            setTimeout(() => {
                setShowSucsses(false);

            }, 6000);
        } catch (err) {
            if (err.response.status === 403) {
                setErr(err.response.data.error);
                setErr(err.response.data.message);
                setshowErr(true);
                setBlockClick(true);
            }
            setTimeout(() => {
                setshowErr(false);
                return null;
            }, 6000);
            console.log(err)
        }
    }
    return (
        <>
            <div className="GroupUserDet1">
                <img className="imgDetals" src={data.profile_picture} alt="" />
                <h1 className="nameDetals">{data.name}</h1>
                <div className="informationDetalsContainer">
                    <MdOutlineBrowserUpdated className="RegistrationIcon" />
                    <p className="Registration">Registration : </p>
                    <p className="Registration">{data.Registration}</p>
                </div>
                <div className="informationDetalsContainer">
                    <IoCubeOutline className="RegistrationIcon" />
                    <p className="Registration">Role :</p>
                    <p className="Registration">{data.role}</p>
                </div>
                <div className="foterGroup1Det">
                    <div className="vreyfiyContainer">
                        <MdVerifiedUser className="vreyfiyIcon" />
                        <p className="vreyfiyText"> Verified</p>

                    </div>
                      {blockClick ? <> <button onClick={() => block(data.user_id)} className="BlockButtn">Block </button> <select className="blockTime"  onChange={handleChange}  name="blockTime" id="blockTime">
                        <option   className="SelectOption" value = "hour"> hour</option>
                        <option  className="SelectOption" value = "day"> day</option>
                        <option  className="SelectOption" value = "month "> month </option>
                        <option  className="SelectOption" value = "year "> year </option>
                        </select> </> : <button onClick={() => unBlock(data.user_id)} className="BlockButtn">UnBlock</button>}

                </div>

            </div>
            <div className="GroupUserDet2">
                <div className="privacy">
                    <p className="privacyTitle">privacy :</p>
                    <div className="linprivacy"></div>
                    <div className="privacyinformation">
                        <div className="privacyinformationContainer1">
                            <BsPersonCircle className="personIcon" />
                            <p className="name">name :</p>
                            <p className="name1" > {data.name}</p>
                        </div>

                        <div className="privacyinformationContainer">
                            <MdOutlineMailOutline className="personIcon" />
                            <p className="name">email :</p>
                            <p className="name1" >{data.email}</p>
                        </div>

                        <div className="privacyinformationContainer">
                            <HiOutlinePhoneIncoming className="personIcon" />
                            <p className="name">phone number :</p>
                            <p className="name1" > {data.phone_number}</p>
                        </div>
                    </div>
                </div>
                <div className="general">
                    <p className="privacyTitle">general :</p>
                    <div className="lingeneral"></div>
                    <div className="generalinformation">

                        <div className="generalinformationContainer1">
                            <GrMapLocation className="personIcon" />
                            <p className="name">residence :</p>
                            <p className="name1" > {data.residence}</p>
                        </div>

                        <div className="generalinformationContainer2">
                            <FaBirthdayCake className="personIcon" />
                            <p className="name">birth date :</p>
                            <p className="name1" >{data.birth_date}</p>
                        </div>

                        <div className="generalinformationContainer2">
                            <LiaTransgenderSolid className="personIcon" />
                            <p className="name">gender :</p>
                            <p className="name1" > {data.gender}</p>
                        </div>

                        <div className="generalinformationContainer2">
                            < MdOutlineRoundaboutLeft className="personIcon" />
                            <p className="name">about me :</p>
                            <p className="name1" > {data.about_me}</p>
                        </div>
                    </div>
                </div>

            </div>

        </>
    )
}