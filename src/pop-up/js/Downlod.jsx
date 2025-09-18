import {  useEffect, useState } from "react";
import { MdArrowBackIosNew } from "react-icons/md";
import User from "../pop-components/User";
import axios from "axios";
import Cookies from "universal-cookie";
import UserDetals from "./UserDetals";
export default function Download({setShowpop}){
    const [value , setValue] = useState('all');
    const [ users , setUser] = useState([]);
    const [showUserDetals,setShowUserDetals] =  useState(false);
    const cookie = new Cookies('');
    const token = cookie.get('Barer');
    const [el1 , setEl1]= useState(true);
    const [el2 , setEl2]= useState(false);
    const [el3 , setEl3]= useState(false);
    const [el4 , setEl4]= useState(false);
    const [el5 , setEl5]= useState(false);
    function handleEl1() {
        setEl1(true);
        setEl2(false);
        setEl3(false);
        setEl4(false);
        setEl5(false);
        setValue('all');
    };
    function handleEl2() {
        setEl1(false);
        setEl2(true);
        setEl3(false);
        setEl4(false);
        setEl5(false);
        setValue('today');
    };
    function handleEl3() {
        setEl1(false);
        setEl2(false);
        setEl3(true);
        setEl4(false);
        setEl5(false);
        setValue('week')
    };
    function handleEl4() {
        setEl1(false);
        setEl2(false);
        setEl3(false);
        setEl4(true);
        setEl5(false);
        setValue('month');
    };
    function handleEl5() {
        setEl1(false);
        setEl2(false);
        setEl3(false);
        setEl4(false);
        setEl5(true);
        setValue('year');
    };
    console.log(value)
     useEffect(()=>{
      axios.post('http://192.168.101.124:8000/api/web/home/statistic/download',{
         filter: value

      },{
        headers:{
            Accept: "*/*",
            Authorization: "Bearer " + token
        }
      }).then((data)=>{setUser(data.data)
        console.log(data)
      })
      .catch((err)=>console.log(err))
    },[value])

    return(
        <div className="DownloadContainer">
        <div className="ContentDownload">
            <div className="TitleDownloadContainer">
            <div className="TitleDownload">
           <div className="backIconDown " onClick={()=>setShowpop(false)}>
           <MdArrowBackIosNew/>
           </div>   
            <h1 className="TitletextDown">Application download</h1>
            </div>
            <div className="DownloadLine" ></div>
            </div>
            <div className="bodyDownload">
                <div className="buttonsUserdown">
                    <button onClick={handleEl1} className={el1?"btnClick":"btnDown"} >ALL</button>
                    <button onClick={handleEl2}  className={el2?"btnClick":"btnDown"} >Today</button>
                    <button onClick={handleEl3}  className={el3?"btnClick":"btnDown"} >From week</button>
                    <button onClick={handleEl4}  className={el4?"btnClick":"btnDown"} >From month</button>
                    <button onClick={handleEl5}  className={el5?"btnClick":"btnDown"} >From years</button>
                </div>
                    <div className="LineDownload"></div>
                    <div className="Users">
                    {users.map((e,index)=>{
                     return   <User key={index} data={e} setShowUserDetals={setShowUserDetals}/>
                    })}
                   {showUserDetals && <UserDetals setShowUserDetals={setShowUserDetals}/>}

                    </div>
                  
            </div>
            </div>
           </div>
    )
}