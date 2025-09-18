import { LiaAudioDescriptionSolid } from "react-icons/lia";
import { FaHashtag } from "react-icons/fa";
import { BsPersonVcardFill } from "react-icons/bs";
import { FaCoins } from "react-icons/fa6";
import { useContext, useEffect, useState } from "react";
import axios from "axios";
import { Admen } from "../../context/context";
import Cookies from "universal-cookie";
export default function EditAccessory({setEdit}){
    const {govrnate } = useContext(Admen);
    const{accessoryId} = useContext(Admen);
    const cookie = new Cookies('');
    const token = cookie.get('Barer');
    const [name , setName]=useState();
    const[price , setPrice] = useState();
    const [quantity,setQuantity] = useState();
    const [description, setDescription]=useState();
   const {edaad , setEdaad} = useContext(Admen)
    console.log(edaad)

    useEffect(()=>{
        axios.post('http://192.168.101.124:8000/api/get/accessories/details',{
            accessory_id : accessoryId,
            warehouse : govrnate
        },{headers:{
            Accept: "*/*",
            Authorization: "Bearer " + token
        }}).then((data)=>{
            setName([data.data.name])
            setPrice([data.data.price])
            setQuantity([data.data.quantity])
            setDescription([data.data.description])
            console.log(data)
        }).catch((err)=>console.log(err))

    },[govrnate , accessoryId]);
    



    async function edit(e) {
        e.preventDefault();
        try{
         let res = await axios.post('http://192.168.101.124:8000/api/edit/accessories/details',{
                accessory_id : accessoryId,
                warehouse : govrnate,
                name : name,
                price : price,
                quantity : quantity,
                description : description
            },{headers:{
                Accept: "*/*",
                Authorization: "Bearer " + token
            }}) 
            
            setEdit(true)
            setEdaad(edaad+1)
            console.log(res)
           }catch(err){
            console.log(err)
            console.log(name)
        }
       
        
    }

    
    return(
        <form className="DetailsLocationFirst"  onSubmit={edit} >
        <section className="Edait">
          <p className="DetailsInformatoinLocationTitle"> Details</p>
          <button type = "submit"  className="BtnEdait"> save</button>
        </section>
        <div className="DetalsContentFood">
            <section className="DetalsFile">
            <BsPersonVcardFill style={{color:"#1495cf"}} className="BsPersonVcardFill" />

            <input className="description"
             value={name}
             onChange={(e)=>{setName(e.target.value)}} /> 

            <p className="TitleFileFood">name</p>
            </section>
            <div className="lineDetals"></div>
  
            <section className="DetalsFile">
            <FaCoins style={{color:"#f88d19"}} className="BsPersonVcardFill" />
            <input className="description" value={price} onChange={(e)=>{setPrice(e.target.value)}}/>
            <p className="TitleFileFood"> price</p>
            </section>
            <div className="lineDetals"></div>
  
  
            <section className="DetalsFile">
            <FaHashtag style={{color:"#60b246"}} className="BsPersonVcardFill" />
            <input className="description" value={quantity}  onChange={(e)=>{setQuantity(e.target.value)}}/> 
            <p className="TitleFileFood"> quantity</p>
            </section>
            <div className="lineDetals"></div>
  
  
            <section className="DetalsFile">
            <LiaAudioDescriptionSolid style={{color:"a71e4a" , fontSize:"50px"}} className="BsPersonVcardFill" />
            <input className="description" value={description} onChange={(e)=>{setDescription(e.target.value)}} /> 
            <p className="TitleFileFood">description</p>
            </section>
            
          </div>
      </form>
  
    )
}