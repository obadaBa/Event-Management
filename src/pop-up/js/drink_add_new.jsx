import axios from "axios";
import { useState } from "react";
import { FaCamera } from "react-icons/fa";
import { MdArrowBackIosNew } from "react-icons/md";
import { PiWarningDiamond } from "react-icons/pi";
import Cookies from "universal-cookie";
export default function Drink_add_new({setShowPoup}) {
 const[name , setName] = useState('');
  const[price , setPrice] = useState('');
  const [description, setDescription] = useState('');
  const[drinkCategory,setdrinkCategory] = useState('');
  const[img , setImg] = useState(null);
  const cookie = new Cookies('');
  const token = cookie.get('Barer');
  const [err, setErr] = useState(null);
  const [showErr , setshowErr] = useState(false);
  const [sucses , setSucses] = useState('')
  const [showSucses , setShowSucses] = useState(false);
  async function add(e) {
    e.preventDefault();
    const formDta = new FormData();
    formDta.append('name' , name);
    formDta.append('price' , price);
    formDta.append('description' , description);
    formDta.append('drink_category_id' , drinkCategory);
    formDta.append('picture' , img);
    
    try{
let res = await axios.post('http://192.168.101.124:8000/api/add/drink',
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
    <div className="drink_add_new">
      <div className="drink_add_new_header">
        <button onClick={()=>{setShowPoup(false)}} type="button" className="drink_add_new_header_back_btn">
          <MdArrowBackIosNew size="2rem" />
        </button>
        <h2 className="drink_add_new_header_h2">Add New drink</h2>
      </div>
      {  <span style={{opacity:showErr? 2 : 0,transition:'opacity 2s ease-in-out'}} className='Erradd'>
      <i  style={{marginLeft:"10px",marginRight:"10px"}} className="fa-solid fa-triangle-exclamation"></i> {err}</span>}
      <form className="drink_add_new_form" onSubmit={add}>
        <div className="drink_add_new_formL">
          <div className="drink_add_new_form_group">
            <label className="drink_add_new_form_group_label" htmlFor="name">
              name
            </label>
            <input
              type="text"
              id="name"
              placeholder="enter your drink name ..."
              className="drink_add_new_form_group_input"
              value={name}
              onChange={(e)=>{setName(e.target.value)}}
            />
          </div>

          <div className="drink_add_new_form_group">
            <label className="drink_add_new_form_group_label" htmlFor="address">
              description
            </label>
            <input
              type="text"
              id="address"
              placeholder="enter your drink description ..."
              className="drink_add_new_form_group_input"
              value={description}
              onChange={(e)=>{setDescription(e.target.value)}}
            />
          </div>
          <div className="drink_add_new_form_group">
            <label className="drink_add_new_form_group_label" htmlFor="price">
              price
              <span className="drink_add_new_form_group_label_redmsg">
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
              placeholder="enter your drink price ..."
              className="drink_add_new_form_group_input"
              value={price}
              onChange={(e)=>{setPrice(e.target.value)}}
            />
          </div>

          <div className="drink_add_new_form_group">
            <label className="drink_add_new_form_group_label" htmlFor="logo">
              picture
            </label>
            <div className="drink_add_new_form_group_input_file_container">
              <div className="drink_add_new_form_group_input_file1">
                <div className="drink_add_new_form_group_input_file_icon_container">
                  <span className="drink_add_new_form_group_input_file_icon">
                    <FaCamera />
                  </span>
                </div>
              </div>
              <input
                type="file"
                className="drink_add_new_form_group_input_file_file"
                id="logo"
                placeholder="enter your picture path..."
               
                onChange={(e)=>{setImg(e.target.files[0])}}
              />
            </div>
          </div>
        </div>

        <div className="drink_add_new_formR">
          <div className="drink_add_new_form_group">
            <label className="drink_add_new_form_group_label" htmlFor="admin">
              drink category
            </label>
            <select
              id="admin"
              style={{ color: "#aaa" }}
              className="drink_add_new_form_group_select"
              value={drinkCategory}
              onChange={(e)=>{setdrinkCategory(e.target.value)}}
            >
              <option value='1'>Cold Drink</option>
              <option value='2'>Hot Drink</option>
              <option value='3'>Cold Drink</option>
              <option value='4'>Cockails</option>
              <option value='5'>Natural juies</option>
              <option value='6'>coffe</option>
              <option value='7'>Alcohols</option>
            </select>
          </div>

          <hr className="drink_add_new_form_group_hr" />

          <div className="drink_add_new_form_group_btn">
            <button type="submit" className="drink_add_new_form_group_btn_save">
              Save
            </button>
          </div>
        </div>
      </form>
    </div>
    </div>
  );
}
