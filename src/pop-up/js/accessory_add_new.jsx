import axios from "axios";
import { useState } from "react";
import { FaCamera } from "react-icons/fa";
import { MdArrowBackIosNew } from "react-icons/md";
import { PiWarningDiamond } from "react-icons/pi";
import Cookies from "universal-cookie";
export default function Accessory_add_new({setShowPoup}) {
  const[warehouse,setWarehouse] = useState('1');
  const[name , setName] = useState('');
  const[price , setPrice] = useState('');
  const[quantity, setQuantity] =useState('');
  const [description, setDescription] = useState('');
  const[accessoryCategory,setAccessoryCategory] = useState('');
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
    formDta.append('warehouse' , warehouse);
    formDta.append('name' , name);
    formDta.append('price' , price);
    formDta.append('quantity' , quantity);
    formDta.append('description' , description);
    formDta.append('accessory_category_id' , accessoryCategory);
    formDta.append('picture' , img);
    
    try{
let res = await axios.post('http://192.168.101.124:8000/api/add/accessory',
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
setShowPoup(false);
    }catch(err){
      console.log(err)
      setErr(err.response.data.error)
      setshowErr(true)
      setTimeout(()=>{
        setshowErr(false);
        
       },6000);
    }

    
  }
  return (
    <div className="location_add_new_screen">
    <div className="accessory_add_new">
      <div className="accessory_add_new_header">
        <button onClick={()=>{setShowPoup(false)}} type="button" className="accessory_add_new_header_back_btn">
          <MdArrowBackIosNew size="2rem" />
        </button>
        <h2 className="accessory_add_new_header_h2">Add New accessory</h2>
      </div>
      {  <span style={{opacity:showErr? 2 : 0,transition:'opacity 2s ease-in-out'}} className='Erradd'>
      <i  style={{marginLeft:"10px",marginRight:"10px"}} className="fa-solid fa-triangle-exclamation"></i> {err}</span>}
      <form className="accessory_add_new_form" onSubmit={add}>
        <div className="accessory_add_new_formL">
          <div className="accessory_add_new_form_group">
            <label
              className="accessory_add_new_form_group_label"
              htmlFor="name"
            >
              name
            </label>
            <input
              type="text"
              id="name"
              placeholder="enter your accessory name ..."
              className="accessory_add_new_form_group_input"
              value={name}
              onChange={(e)=>setName(e.target.value)}
            />
          </div>

          <div className="accessory_add_new_form_group">
            <label
              className="accessory_add_new_form_group_label"
              htmlFor="address"
            >
              description
            </label>
            <input
              type="text"
              id="address"
              placeholder="enter your accessory description ..."
              className="accessory_add_new_form_group_input"
              value={description}
              onChange={(e)=>setDescription(e.target.value)}
            />
          </div>
          <div className="accessory_add_new_form_group">
            <label
              className="accessory_add_new_form_group_label"
              htmlFor="price"
            >
              price
              <span className="accessory_add_new_form_group_label_redmsg1">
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
              placeholder="enter your accessory price ..."
              className="accessory_add_new_form_group_input"
              value={price}
              onChange={(e)=>setPrice(e.target.value)}
            />
          </div>

          <div className="accessory_add_new_form_group">
            <label
              className="accessory_add_new_form_group_label"
              htmlFor="price"
            >
              quantity
              <span className="accessory_add_new_form_group_label_redmsg2">
                <PiWarningDiamond
                  size="1.4rem"
                  style={{ translate: "-10px 5px" }}
                />
                not more than 1000 pieces
              </span>
            </label>
            <input
              type="text"
              id="price"
              placeholder="enter your accessory quantity ..."
              className="accessory_add_new_form_group_input"
              value={quantity}
              onChange={(e)=>setQuantity(e.target.value)}
            />
          </div>
        </div>

        <div className="accessory_add_new_formR">
          <div className="accessory_add_new_form_group">
            <label
              className="accessory_add_new_form_group_label"
              htmlFor="logo"
            >
              picture
            </label>
            <div className="accessory_add_new_form_group_input_file_container">
              <div className="accessory_add_new_form_group_input_file1">
                <div className="accessory_add_new_form_group_input_file_icon_container">
                  <span className="accessory_add_new_form_group_input_file_icon">
                    <FaCamera />
                  </span>
                </div>
              </div>
              <input
                type="file"
                className="accessory_add_new_form_group_input_file_file"
                id="logo"
                placeholder="enter your picture path..."
                onChange={(e)=>setImg(e.target.files[0])}
              />
            </div>
          </div>

          <div className="accessory_add_new_form_group">
            <label
              className="accessory_add_new_form_group_label"
              htmlFor="admin"
            >
              accessory category
            </label>
            <select
              id="admin"
              style={{ color: "#aaa" }}
              className="accessory_add_new_form_group_select"
              onChange={(e)=>setAccessoryCategory(e.target.value)}
            >
             <option value="1">Decoration</option>
             <option value="2">Basics</option>
             <option value="3">Religious</option>
            <option value="4">Visual Presentation</option>
            <option value="5">Electrical Equipment</option>
            <option value="6">Lighting Equipment</option>
            <option value="7">Audio Equipment</option>
            </select>
          </div>

          <div className="accessory_add_new_form_group">
            <label
              className="accessory_add_new_form_group_label"
              htmlFor="admin"
            >
              warehouse
            </label>
            <select
              id="admin"
              style={{ color: "#aaa" }}
              className="accessory_add_new_form_group_select"
              onChange={(e)=>setWarehouse(e.target.value)}
            >
               <option value="1">Damascus</option>
               <option value="2">Homs</option>
               <option value="3">Tartus</option>
               <option value="4">Aleppo</option>
               <option value="5">Suwayda</option>
               <option value="6">Daraa</option>
               <option value="7">Raqqa</option>
            </select>
          </div>

          <hr className="accessory_add_new_form_group_hr" />

          <div className="accessory_add_new_form_group_btn">
            <button
              type="submit"
              className="accessory_add_new_form_group_btn_save"
            >
              Save
            </button>
          </div>
        </div>
      </form>
    </div>
    </div>
  );
}
