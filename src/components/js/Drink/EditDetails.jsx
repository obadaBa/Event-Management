import { LiaAudioDescriptionSolid } from "react-icons/lia";
import { BsPersonVcardFill } from "react-icons/bs";
import { FaCoins } from "react-icons/fa6";
import Cookies from "universal-cookie";
import { useContext, useEffect, useState } from "react";
import { Admen } from "../../../context/context";
import axios from "axios";
export default function EdaitDetails({setEdit}){
    const cookie = new Cookies('');
    const token = cookie.get('Barer');
    const [name , setName]=useState ('');
    const[price , setPrice] = useState ('');
    const [description, setDescription]= useState('');
    const{drinkId } = useContext(Admen);
    useEffect(()=>{
        axios.get(`http://192.168.101.124:8000/api/get/drinks/details/${drinkId}`,
        {headers:{
            Accept: "*/*",
            Authorization: "Bearer " + token
        }}).then((data)=>{
            setName(data.data.name)
            setPrice(data.data.price)
            setDescription(data.data.description)
            console.log(data)
        }).catch((err)=>console.log(err))

    },[drinkId]);


    async function edit(e) {
        e.preventDefault();
        try{
         let res = await axios.post(`http://192.168.101.124:8000/api/edit/drinks/details/${drinkId}`,{
                name : name,
                price : price,
                description : description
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
              <button type="submit" className="BtnEdait"> save</button>
            </section>
            <div className="DetalsContentFood">
                <section className="DetalsFile">
                <BsPersonVcardFill style={{color:"#1495cf"}} className="BsPersonVcardFill" />
                <input value={name}
                onChange={(e)=>setName(e.target.value)}
                 className="description"/> 
                <p className="TitleFileFood">name</p>
                </section>
                <div className="lineDetals"></div>
   
                <section className="DetalsFile">
                <FaCoins style={{color:"#f88d19"}} className="BsPersonVcardFill" />
                <input value={price}
                onChange={(e)=>setPrice(e.target.value)}
                className="description "/> 
                <p className="TitleFileFood"> price</p>
                </section>
                <div className="lineDetals"></div>
   
                <section className="DetalsFile">
                <LiaAudioDescriptionSolid style={{color:"a71e4a" , fontSize:"50px"}} className="BsPersonVcardFill" />
                <input value={description}
                onChange={(e)=>setDescription(e.target.value)}
                 className="description"/> 
                <p className="TitleFileFood">description</p>
                </section>
                
              </div>
          </form>
 
    )
}