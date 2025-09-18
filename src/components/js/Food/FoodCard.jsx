import { FaCamera } from "react-icons/fa";
import { FaCoins } from "react-icons/fa6";
import { BiCategory } from "react-icons/bi";
import { GrMapLocation } from "react-icons/gr";
import { useContext, useRef, useState } from 'react';
import { Admen } from '../../../context/context';
import Cookies from "universal-cookie";
import axios from "axios";
export default function FoodCard({setFirstShowFood , data , }){
  const{foodId , setFoodId}= useContext(Admen);
  const{updatePhoto, setUpdatePhoto}= useContext(Admen);
  const cookie = new Cookies('');
  const token = cookie.get('Barer');
 
    function clickCard(){
      setFirstShowFood(false);
        setFoodId(data.id)
      }
      var id = data.id
      async function update(file , e  ) {
      /*    e.stopPropagation()  */
        const formDta = new FormData();
        formDta.append('food_id',foodId)
        formDta.append('picture' , file)
        try{
          await axios.post('http://192.168.101.124:8000/api/owner/food/update-picture',formDta,{
headers:{
  Accept: "*/*",
  'Content-Type':'multipart/form-data' ,
  Authorization: "Bearer " + token
}
          })
          setUpdatePhoto(updatePhoto+1);
        }catch(err){
          console.log(err)
        }
      }
    return(
      <>
        <div onClick={clickCard} className="InformationShowCardFood">
            <div className="InformationShowCarFooddPart1">
                <p className="InformationShowCardTitleFood">{data.name}</p>
                 <p className="InformationShowCardContntFood"><GrMapLocation className="GrMapLocation" />{data.country_of_origin}</p>
                 <p className="InformationShowCardContntFood"><FaCoins className="GrMapLocation" /> {data.price} </p>
                 <p className="InformationShowCardContntFood"><BiCategory className="GrMapLocation" /> {data.food_category} </p>
            </div>
            <div className="InformationShowCardFoodPart2">
            <img className="ImgFoodShow" src={data.picture} alt="" />
            <div className=" mrl40Food">
            <input type="file" name="drink-image" id={data.id} style={{
            display: 'none'
            
          }}
          onChange={(e)=>update(e.target.files[0])}
          
          />
          <label htmlFor={data.id}>
          <FaCamera /* onClick={()=>update(data.id)} */ />

          </label>
              </div>
            </div>
          </div>
          </>
    )
}