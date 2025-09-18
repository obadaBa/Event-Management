import { useState } from "react"
import { NavLink } from "react-router-dom";
import { IoLogOutOutline } from "react-icons/io5";
import axios from "axios";
import Cookies from "universal-cookie";
import { FaBook } from "react-icons/fa6";
import { BsDatabaseFillDash } from "react-icons/bs";
const cookie = new Cookies('');
const token = cookie.get('Barer');
console.log(token)

async function log_out(){
    try{
        let res = await axios.post('http://192.168.101.124:8000/api/logout',null,{
            headers:{
                    Accept: "application/json",
                    Authorization: "Bearer " + token
                  
            }
        });
           cookie.remove('Barer')
          window . location.pathname = '/login'
          console.log(res)
    }catch(err){
        console.log(err)

    }

}

export default function SaidBar(){
    const [el1 , setEl1]= useState(true);
    const [el2 , setEl2]= useState(false);
    const [el3 , setEl3]= useState(false);
    const [el4 , setEl4]= useState(false);
    function handleEl1() {
        setEl1(true);
        setEl2(false);
        setEl3(false);
        setEl4(false);
    };
    function handleEl2() {
        setEl1(false);
        setEl2(true);
        setEl3(false);
        setEl4(false);
    };
    function handleEl3() {
        setEl1(false);
        setEl2(false);
        setEl3(true);
        setEl4(false);
    };
    function handleEl4() {
        setEl1(false);
        setEl2(false);
        setEl3(false);
        setEl4(true);
    };

    return(
        <ul className="Side">
        <div style={{height:"60px"}}></div>
        <NavLink  to='/' onClick={handleEl1} className="SaidLink">{el1? <p>home</p>:<i className="fa-solid fa-house"></i>}</NavLink>
        <NavLink to='/Rating' onClick={handleEl2} className="SaidLink">{el2? <p>Rating</p>:<BsDatabaseFillDash />}</NavLink>
        <NavLink to='/Revers' onClick={handleEl4} className="SaidLink">{el4? <p>reservation</p>:<FaBook />}</NavLink>
        <IoLogOutOutline onClick={log_out} className="LogOut" />
    </ul>
    )
}