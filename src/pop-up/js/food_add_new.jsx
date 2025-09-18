import axios from "axios";
import { useState } from "react";
import { FaCamera } from "react-icons/fa";
import { MdArrowBackIosNew } from "react-icons/md";
import { PiWarningDiamond } from "react-icons/pi";
import Cookies from "universal-cookie";
export default function Food_add_new({setShowPoup}) {
  const[name , setName] = useState('');
  const[price , setPrice] = useState('');
  const [description, setDescription] = useState('');
  const[foodCategory,setFoodCategory] = useState('');
  const[img , setImg] = useState(null);
  const[country, setCountry] = useState('');
  const [err, setErr] = useState(null);
  const [showErr , setshowErr] = useState(false);
  const [sucses , setSucses] = useState('')
  const [showSucses , setShowSucses] = useState(false);
  const cookie = new Cookies('');
  const token = cookie.get('Barer');
  async function add(e) {
    e.preventDefault();
    const formDta = new FormData();
    formDta.append('name' , name);
    formDta.append('price' , price);
    formDta.append('description' , description);
    formDta.append('food_category_id' , foodCategory);
    formDta.append('picture' , img);
    formDta.append('country_of_origin' , country)
    try{
let res = await axios.post('http://192.168.101.124:8000/api/add/food',
 formDta
,{headers:{
  Accept: "*/*",
  'Content-Type':'multipart/form-data' ,
  Authorization: "Bearer " + token
}});
console.log(res);
setSucses(res.data.message);
setShowSucses(true);
setTimeout(() => {
setShowSucses(false);

}, 6000);
setShowPoup(false)
    }catch(err){
      console.log(err);
      setErr(err.response.data.error)
    setshowErr(true)
    setTimeout(()=>{
      setshowErr(false);
      
     },6000);
    }

    
  }
  return (
    <div className="location_add_new_screen">
    <div className="food_add_new">
      <div className="food_add_new_header">
        <button onClick={()=>{setShowPoup(false)}} type="button" className="food_add_new_header_back_btn">
          <MdArrowBackIosNew size="2rem" />
        </button>
        <h2 className="food_add_new_header_h2">Add New food</h2>
      </div>
      {  <span style={{opacity:showErr? 2 : 0,transition:'opacity 2s ease-in-out'}} className='Erradd'>
      <i  style={{marginLeft:"10px",marginRight:"10px"}} className="fa-solid fa-triangle-exclamation"></i> {err}</span>}
      <form className="food_add_new_form" onSubmit={add}>
        <div className="food_add_new_formL">
          <div className="food_add_new_form_group">
            <label className="food_add_new_form_group_label" htmlFor="name">
              name
            </label>
            <input
              type="text"
              id="name"
              value={name}
              onChange={(e)=>{setName(e.target.value)}}
              placeholder="enter your food name ..."
              className="food_add_new_form_group_input"
            />
          </div>

          <div className="food_add_new_form_group">
            <label className="food_add_new_form_group_label" htmlFor="address">
              description
            </label>
            <input
            value={description}
            onChange={(e)=>{setDescription(e.target.value)}}
              type="text"
              id="address"
              placeholder="enter your food description ..."
              className="food_add_new_form_group_input"
            />
          </div>
          <div className="food_add_new_form_group">
            <label className="food_add_new_form_group_label" htmlFor="price">
              price
              <span className="food_add_new_form_group_label_redmsg">
                <PiWarningDiamond
                  size="1.4rem"
                  style={{ translate: "-10px 5px" }}
                />
                in Syrian pound
              </span>
            </label>
            <input
              type="text"
              id="price"
              value={price}
              onChange={(e)=>{setPrice(e.target.value)}}
              placeholder="enter your food price ..."
              className="food_add_new_form_group_input"
            />
          </div>

          <div className="food_add_new_form_group">
            <label className="food_add_new_form_group_label" htmlFor="address">
              country of origin
            </label>
            <input
            value={country}
            onChange={(e)=>{setCountry(e.target.value)}}
              type="text"
              id="address"
              placeholder="enter your food country of origin ..."
              className="food_add_new_form_group_input"
            />
          </div>
        </div>

        <div className="food_add_new_formR">
          <div className="food_add_new_form_group">
            <label className="food_add_new_form_group_label" htmlFor="logo">
              picture
            </label>
            <div className="food_add_new_form_group_input_file_container">
              <div className="food_add_new_form_group_input_file1">
                <div className="food_add_new_form_group_input_file_icon_container">
                  <span className="food_add_new_form_group_input_file_icon">
                    <FaCamera />
                  </span>
                </div>
              </div>
              <input
                type="file"
                onChange={(e)=>{setImg(e.target.files[0])}}
                className="food_add_new_form_group_input_file_file"
                id="logo"
                placeholder="enter your picture path..."
              />
            </div>
          </div>

          <div className="food_add_new_form_group">
            <label className="food_add_new_form_group_label" htmlFor="admin">
              food category
            </label>
            <select
              id="admin"
              value={foodCategory}
              onChange={(e)=>{setFoodCategory(e.target.value)}}
              style={{ color: "#aaa" }}
              className="food_add_new_form_group_select"
            >
              <option value='1'>Orintal Meals</option>
              <option value='2'>Westerm Meals</option>
              <option value='3'>Grills</option>
              <option value='4'>Seafood</option>
              <option value='5'>Hot Appetizers</option>
              <option value='6'>Cold Meals</option>
              <option value='7'>Pastries</option>
              <option value='8'>Soups</option>
              <option value='9'>Salads</option>
              <option value='10'>Desserts</option>
              <option value='11'>Eastern Sweets</option>
              <option value='12'>Cake</option>
            </select>
          </div>

          <hr className="food_add_new_form_group_hr" />

          <div className="food_add_new_form_group_btn">
            <button type="submit" className="food_add_new_form_group_btn_save">
              Save
            </button>
          </div>
        </div>
      </form>
    </div>
    </div>
  );
}
