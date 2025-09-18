import { MdArrowBackIosNew } from "react-icons/md";
import img from '../../Asset/map.jpg'
import { IoLocationOutline } from "react-icons/io5";
import LocationContainer from "../pop-components/LocationContainer";
import Cookies from "universal-cookie";
import { useEffect, useState } from "react";
import axios from "axios";
export default function Location({ setShowpop }) {
    const cookie = new Cookies('');
    const token = cookie.get('Barer');
    const[locations , setLocations]= useState([]);
    const [ value , setValue] = useState('all');
    function damass(){
        setValue('Damascus')
    }
    function aleppo(){
        setValue('Aleppo')
    }
    function  tartus(){
        setValue('Tartus')
    }
    function homs(){
        setValue('Homs')
    }
    function Suwayda(){
        setValue('Suwayda')
    }
    function Daraa(){
        setValue('Daraa')
    }
    function Raqqa(){
        setValue('Raqqa')
    }
    useEffect(()=>{
        axios.post('http://192.168.101.124:8000/api/web/home/statistic/warehouse',{
            governorate : value
        },{
            headers:{
                Accept: "*/*",
                Authorization: "Bearer " + token
            }
        }).then((data)=>setLocations(data.data))
        .catch((err)=>console.log(err))
    },[value])
    return (
        <div className="LocationContainer">
            <div className="ContentLocation">
                <div className="TitleLocationContainer">
                    <div className="TitleLocation">
                        <div className="backIconLocation " onClick={() => setShowpop(false)}>
                            <MdArrowBackIosNew />
                        </div>
                        <h1 className="TitletextLocation">Warehouse counts</h1>
                    </div>
                    <div className="LocationLine" ></div>
                </div>
                <div className="BodyLocation">
                    <div className="Group1">
                        <h1 className="DescriptionLocation">Select governorate :</h1>
                        <img className="map" src={img} alt="" />
                        <button onClick={()=>{setValue('all')}} className="LocationButton"> ALL</button>
                        <IoLocationOutline onClick={aleppo} className="Alepo" />
                        <IoLocationOutline onClick={Raqqa} className="raqa" />
                        <IoLocationOutline onClick={tartus} className="tatuos" />
                        <IoLocationOutline onClick={homs} className="homs" />
                        <IoLocationOutline onClick={damass} className="damascus" />
                        <IoLocationOutline onClick={Daraa} className="daraa" />
                        <IoLocationOutline onClick={Suwayda} className="suwayda" />
                    </div>
                    <div className="LineLocation"></div>
                     <div className="Group2">
                        {locations.map((e,index)=>{
                         return <LocationContainer data={e} color={index}/>
                        })}
                      






                        
                     </div>
                </div>

            </div>
        </div>

    )
}