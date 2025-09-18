import { FaCamera } from "react-icons/fa";
import { LuCalendarClock } from "react-icons/lu";
import { FaDiceD6 } from "react-icons/fa";
import { MdVerifiedUser } from "react-icons/md";
/* import I2 from "../../Assets/test.jpg"; */
import img from '../../Asset/photo_5922735742449205742_y.jpg'
import { useEffect, useState } from "react";
import axios from "axios";
import Cookies from "universal-cookie";
export default function Profilegen({ setErr , setshowErr , setSucses  , setShowSucses}) {
  const[name , setName] = useState('');
  const[email,SetEmail] = useState('');
  const[phone , setPhone] = useState('');
  const[pass ,setPass] = useState('');
  const[birth_date,setBirth_date] = useState('');
  const[residence,setresidence] = useState('');
  const[bio, setBio] = useState('');
  const cookie = new Cookies('');
  const token = cookie.get('Barer');
  const[prifile1 , setProfile1] = useState([]);

  


  /* function profile({data}){
    return(
      <div className="profile_gen_p_container">
          <img className="profile_gen_p_container_img" src={data.picture} alt="test" />
          <h3 className="profile_gen_p_container_h3"><LuCalendarClock /> <p className="ProfilNameValue">Registration :</p> <p className="ProfilNameValue">{data.Registration}</p> </h3>
          <h3 className="profile_gen_p_container_h3"><FaDiceD6 /><p className="ProfilNameValue">Rol :</p> <p className="ProfilNameValue">{data.role}</p></h3>
          <h3 className="profile_gen_p_container_h3"><MdVerifiedUser /><p className="ProfilNameValue">{data.verified} </p></h3>
          <div class="profile_gen_p_container_icon">
                            <label for="profile_photo_input" style={{cursor: 'pointer'}}>
                            <FaCamera size="1.1rem" style={{translate:'0 2px'}}/>
                            </label>
                            <input type="file" id="profile_photo_input" style={{display: 'none'}}/>
                        </div>
          </div>
    )
  } */
  useEffect((e)=>{
    axios.get('http://192.168.101.124:8000/api/admin_owner/get/profile',{
      headers:{
        Accept: "application/json",
      Authorization: "Bearer " + token
      }
    }).then((data)=>{
      setName(data.data.name)
      setPhone(data.data.phone_number)
      SetEmail(data.data.email)
      setBirth_date(data.data.birth_date)
      setProfile1([data.data])
    }).catch((err)=>{console.log(err)})
  },[]);
  async function save(e) {
     e.preventDefault();
    try{
      let res = await axios.post('http://192.168.101.124:8000/api/admin_owner/edit/profile',
        {
          name : name,
          email: email,
          password : pass,
          phone_number: phone,
          birthday: birth_date,
          residence: residence,
          bio: bio
      },{
       headers:{
        Accept: "application/json",
        Authorization: "Bearer " + token
       }
      })
      console.log(res);
      setSucses(res.data.message);
      setShowSucses(true);
      setTimeout(() => {
      setShowSucses(false);

      }, 6000);
    }catch(err){
    console.log(err);
    setErr(err.response.data.error);
    setshowErr(true)
    setTimeout(()=>{
      setshowErr(false);
      
     },6000);
    }
    
    
  }

  async function update(file) {
    const formDta = new FormData();
    formDta.append('profile_picture' , file)
    try{
      await axios.post('http://192.168.101.124:8000/api/user/profile/picture',formDta,{
headers:{
Accept: "*/*",
'Content-Type':'multipart/form-data' ,
Authorization: "Bearer " + token
}
      })
    }catch(err){
      console.log(err)
    }
  }
  
  return (
    <div className="profile_gen_formA">
      <form className="profile_gen_form" onSubmit={save}>
      <div className="profile_gen_formL">
      <h1 className="profile_gen_formA_header">
      General
      </h1>
      <div className="profile_gen_form_group-inline">
      <div className="profile_gen_form_group">
            <label className="profile_gen_form_group_label" htmlFor="name">
            name 
            </label>
            <input
              type="text"
              id="name"
          
              className="profile_gen_form_group_input"
              value={name}
              onChange={(e)=>setName(e.target.value)}
            />
          </div>

            <div className="profile_gen_form_group">
            <label className="profile_gen_form_group_label" htmlFor="name">
            birthday
            </label>
            <input
              type="date"
              id="name"
          
              className="profile_gen_form_group_input"
              value={birth_date}
              onChange={(e)=>setBirth_date(e.target.value)}
            />
          </div>
          </div>
          <div className="profile_gen_form_group-inline">
          <div className="profile_gen_form_group">
            <label className="profile_gen_form_group_label" htmlFor="name">
           Phone
            </label>
            <input
              type="text"
              id="name"
              value={phone}
              onChange={(e)=>{setPhone(e.target.value)}}
             
              className="profile_gen_form_group_input"
            />
          </div>

            <div className="profile_gen_form_group">
            <label className="profile_gen_form_group_label mlprofile" htmlFor="name">
             email
            </label>
            <input
              type="text"
              id="name"
            
              className="profile_gen_form_group_input mlprofile"
              value={email}
              onChange={(e)=>{SetEmail(e.target.value)}}
            />
          </div>
          </div>

          <div className="profile_gen_form_group-inline ">
          <div className="profile_gen_form_group">
            <label className="profile_gen_form_group_label" htmlFor="name">
           residence
            </label>
            <input
            placeholder="Enter the residenc"
              type="text"
              id="name"
              value={residence}
              onChange={(e)=>{setresidence(e.target.value)}}
             
              className="profile_gen_form_group_input"
            />
          </div>

            <div className="profile_gen_form_group">
            <label className="profile_gen_form_group_label mlprofile" htmlFor="name">
           Password
            </label>
            <input
              type="text"
              id="name"
              placeholder="*********"
              value={pass}
              onChange={(e)=>{setPass(e.target.value)}}
             
              className="profile_gen_form_group_input mlprofile"
            />
          </div>
          </div>
          <div className="profile_gen_form_group">
            <label className="profile_gen_form_group_label" htmlFor="name">
             bio
            </label>
            <input
            placeholder="Enter the bio"
              type="text"
              id="name"
              value={bio}
              onChange={(e)=>{setBio(e.target.value)}}
              
              className="profile_gen_form_group_input"
            />
          </div>
        </div>

        <div className="profile_gen_formR">
         {prifile1.map((data)=>(
          <div className="profile_gen_p_container">
          <img className="profile_gen_p_container_img" src={data.picture} alt="test" />
          <h3 className="profile_gen_p_container_h3"><LuCalendarClock /> <p className="ProfilNameValue">Registration :</p> <p className="ProfilNameValue">{data.Registration}</p> </h3>
          <h3 className="profile_gen_p_container_h3"><FaDiceD6 /><p className="ProfilNameValue">Rol :</p> <p className="ProfilNameValue">{data.role}</p></h3>
          <h3 className="profile_gen_p_container_h3"><MdVerifiedUser style={{color:"green"}} /><p className="ProfilNameValue">{data.verified} </p></h3>
          <div class="profile_gen_p_container_icon">
          <input type="file" name="drink-image" id='profile_usr' style={{
            display: 'none'
            
          }}
          onChange={(e)=>update(e.target.files[0])}
          
          />
          <label htmlFor='profile_usr'>
          <FaCamera />

          </label>
                        </div>
          </div>

         ))}
          <div className="profile_gen_form_group_btn">
            <button
              type="submit"
              className="profile_gen_form_group_btn_save"
            >
              Save
            </button>
          </div>
        </div>
      </form>
    </div>
  );
}

