import { BsPersonVcardFill } from "react-icons/bs";
import { FaCoins } from "react-icons/fa6";
import { FaHourglassEnd } from "react-icons/fa6";
import { FaHourglassStart } from "react-icons/fa";
import { TiGroup } from "react-icons/ti";
import axios from "axios";
import { useContext, useEffect, useState } from "react";
import { Admen } from "../../../context/context";
import Cookies from "universal-cookie";
export default function EditDetailsLocation({ setEdit}){
    const cookie = new Cookies('');
    const token = cookie.get('Barer');
    const [name , setName]=useState ('');
    const[price , setPrice] = useState ('');
    const [open , setOpen] = useState('');
    const[close , setClose] = useState('')
    const [capacity, setCapacity]= useState('');
    const{locationId } = useContext(Admen);
    useEffect(()=>{
        axios.get(`http://192.168.101.124:8000/api/get/location/details/${locationId}`,
        {headers:{
            Accept: "*/*",
            Authorization: "Bearer " + token
        }}).then((data)=>{
            setName(data.data.name)
            setPrice(data.data.hour_price)
            setOpen(data.data.open_time)
            setClose(data.data.close_time)
            setCapacity(data.data.capacity)
            console.log(data)
        }).catch((err)=>console.log(err))

    },[locationId]);

    async function edit(e) {
        e.preventDefault();
        try{
         let res = await axios.post(`http://192.168.101.124:8000/api/edit/location/details/${locationId}`,{
                name : name,
                price : price,
                open: open,
                close: close,
                capacity : capacity
            },{headers:{
                Accept: "*application/json",
                Authorization: "Bearer " + token
            }}) 
            
            setEdit(true)

            console.log(res)
           }catch(err){
            console.log(err)
            console.log(name)

        }
       
        
    }
    
    return(
        <form className="DetailsLocationFirst" onSubmit={edit}>
        <section className="Edait">
          <p className="DetailsInformatoinLocationTitle"> Details</p>
          <button className="BtnEdait"> save</button>
        </section>
        <div className="DetalsContent">
            <section className="DetalsFile">
            <BsPersonVcardFill style={{color:"#1495cf"}} className="BsPersonVcardFill" />
            <input value={name} onChange={(e)=>setName(e.target.value)} className="NameValue"/> 
            <p className="TitleFile">name</p>
            </section>
            <div className="lineDetals"></div>

            <section className="DetalsFile">
            <FaCoins style={{color:"#f88d19"}} className="BsPersonVcardFill" />
            <input className="NameValue"  value={price} onChange={(e)=>{setPrice(e.target.value)}}/>
            <p className="TitleFile">hour price</p>
            </section>
            <div className="lineDetals"></div>

            <section className="DetalsFile">
            <FaHourglassEnd style={{color:"#60b246"}} className="BsPersonVcardFill" />
            <input className="NameValue" value={open}  onChange={(e)=>{setOpen(e.target.value)}}/>
            <p className="TitleFile">open</p>
            </section>
            <div className="lineDetals"></div>

            <section className="DetalsFile">
            <FaHourglassStart style={{color:"#f33128"}} className="BsPersonVcardFill" />
            <input className="NameValue" value={close}  onChange={(e)=>{setClose(e.target.value)}}/> 
            <p className="TitleFile">close</p>
            </section>
            <div className="lineDetals"></div>

            <section className="DetalsFile">
            <TiGroup style={{color:"a71e4a"}} className="BsPersonVcardFill" />
            <input className="NameValue" value={capacity} onChange={(e)=>{setCapacity(e.target.value)}}/>
            <p className="TitleFile">capacity</p>
            </section>
            
          </div>
      </form>
    )
}