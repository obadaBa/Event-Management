import axios from "axios";
import { useState } from "react";
import { FaCamera } from "react-icons/fa";
import Cookies from "universal-cookie";
export default function Profile_add({setErr,setshowErr,setSucses,setShowSucses}) {
  const[name , setName] = useState('');
  const[email,SetEmail] = useState('');
  const[phone , setPhone] = useState('');
  const[pass ,setPass] = useState('');
  const[birth_date,setBirth_date] = useState('');
  const[residence,setresidence] = useState('');
  const[gender , setGender] = useState('');
  const[img, setimg] = useState('');
  const cookie = new Cookies('');
  const token = cookie.get('Barer');


  async function add(e) {
    e.preventDefault();
    const formDta = new FormData();
    formDta.append('name', name);
    formDta.append('email', email);
    formDta.append('password', pass);
    formDta.append('phone_number', phone);
    formDta.append('birthday', birth_date);
    formDta.append('gender', gender);
    formDta.append('residence', residence);
    formDta.append('picture', img);
    try {
      let res = await axios.post('http://192.168.101.124:8000/api/add/admin',
        formDta
        , {
          headers: {
            Accept: "*/*",
            'Content-Type': 'multipart/form-data',
            Authorization: "Bearer " + token
          }
        });
      console.log(res);
      setSucses(res.data.message);
      setShowSucses(true);
      setTimeout(() => {
      setShowSucses(false);

      }, 6000);
    } catch (err) {
      console.log(err)
      setErr(err.response.data.error);
      setshowErr(true)
      setTimeout(()=>{
        setshowErr(false);
        
       },6000);
    }
  }

  return (
    <div className="profile_add_formA">
        <h1 className="profile_add_formA_header">Add new Admin</h1>
    <form onSubmit={add} className="profile_add_form">
      <div className="profile_add_formL">
        <div className="profile_add_form_group">
          <label className="profile_add_form_group_label" htmlFor="name">
            name
          </label>
          <input
            type="text"
            id="name"
            value={name}
            onChange={(e)=>setName(e.target.value)}
            placeholder="enter admin name ..."
            className="profile_add_form_group_input"
          />
        </div>
        <div className="profile_add_form_group">
          <label className="profile_add_form_group_label" htmlFor="name">
            email
          </label>
          <input
            value={email}
            onChange={(e)=>{SetEmail(e.target.value)}}
            type="email"
            id="name"
            placeholder="enter admin email ..."
            className="profile_add_form_group_input"
          />
        </div>
        
          <div className="profile_add_form_group">
            <label
              className="profile_add_form_group_label"
              htmlFor="address"
            >
              phone number
            </label>
            <input
             value={phone}
             onChange={(e)=>{setPhone(e.target.value)}}
              type="text"
              id="address"
              placeholder="enter admin phone number ..."
              className="profile_add_form_group_input"
            />
          </div>
          
        
          <div className="profile_add_form_group">
            <label
              className="profile_add_form_group_label"
              htmlFor="address"
            >
              password
            </label>
            <input
                value={pass}
                onChange={(e)=>{setPass(e.target.value)}}
              type="text"
              id="address"
              placeholder="enter admin password ..."
              className="profile_add_form_group_input"
            />
          </div>
      </div>

      <div className="profile_add_formR">
      <div className="location_add_new_form_group-inline">
      <div className="profile_add_form_group">
            <label
              className="profile_add_form_group_label"
              htmlFor="address"
            >
              birth date
            </label>
            <input
             value={birth_date}
             onChange={(e)=>setBirth_date(e.target.value)}
              type="date"
              id="address"
              placeholder="admin birthdate..."
              className="profile_add_form_group_input"
            />
          </div>

          <div className="profile_add_form_group">
            <label className="profile_add_form_group_label" htmlFor="admin">
              gender
            </label>
            <select
                value={gender}
                onChange={(e)=>{setGender(e.target.value)}}
              id="admin"
              style={{ color: "#aaa" }}
              className="profile_add_form_group_select"
            >
              <option value='male'>male</option>
              <option value='femle'>female</option>
            </select>
          </div>
          
        </div>
        <div className="profile_add_form_group">
            <label
              className="profile_add_form_group_label"
              htmlFor="address"
            >
              residence
            </label>
            <input
            value={residence}
            onChange={(e)=>{setresidence(e.target.value)}}
              type="text"
              id="address"
              placeholder="enter admin place of residence ..."
              className="profile_add_form_group_input"
            />
          </div>

          <div className="profile_add_form_group">
            <label className="profile_add_form_group_label" htmlFor="logo">
            profile_add picture
            </label>
            <div className="profile_add_form_group_input_file_container">
              <div className="profile_add_form_group_input_file1">
                <div className="profile_add_form_group_input_file_icon_container">
                  <span className="profile_add_form_group_input_file_icon">
                    <FaCamera />
                  </span>
                </div>
              </div>
              <input
             
              onChange={(e)=>setimg(e.target.files[0])}
                type="file"
                className="profile_add_form_group_input_file_file"
                id="logo"
                placeholder="enter your picture path..."
              />
            </div>
            </div>


          <hr className="profile_add_form_group_hr" />

          <div className="profile_add_form_group_btn">
            <button type="submit" className="profile_add_form_group_btn_save">
              Save
            </button>
          </div>
        </div>
    </form>
      </div>
  );
}