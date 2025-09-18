import axios from "axios";
import { useEffect, useState } from "react";
import Cookies from "universal-cookie";
export default function Profile_update({setErr , setshowErr , setSucses ,setShowSucses}) {
  const [adminLocations, setAdminLocations] = useState([]);
  const [adminLocationsErrors, setAdminLocationsErrors] = useState(null);
  const[oldAdmin,setOldAdmin] = useState('');
  const[oldEmail , setOldEmail]=useState('');
  const[newAdmin , setNewAdmin] = useState('');
  const[location , setLocation] = useState('')
  const [adminNewLocations, setAdminNewLocations] = useState([]);
  const [error, setError] = useState(null);
  const [locationValue, setLocationValue] = useState([]);
  const [locationErr, setLocationErr] = useState(null);
  const cookie = new Cookies('');
  const token = cookie.get('Barer');
  useEffect(() => {
    const getLocations = async () => {
      try {
        let res = await axios.get('http://192.168.101.124:8000/api/profile/helper/select/old_admin'
          , {
            headers: {
              Accept: "*/*",
              'Content-Type': 'multipart/form-data',
              Authorization: "Bearer " + token
            }
          });
        console.log(res.data)
        setAdminLocations(res.data)
      } catch(err){
        console.log(err.response)
        if (err.response) {
          if (err.response) {
            if (err.response.message) {
              setAdminLocationsErrors(err.response.data.message)
              
            }
          }
        }
       
      }
    }
    getLocations()
  }, []);


  useEffect(() => {
    const getNewAdmin = async () => {
      try {
        let res = await axios.get('http://192.168.101.124:8000/api/profile/helper/select/new_admin'
          , {
            headers: {
              Accept: "*/*",
              'Content-Type': 'multipart/form-data',
              Authorization: "Bearer " + token
            }
          });
        console.log(res.data)
        setAdminNewLocations(res.data)
      } catch (err){
        console.log(err)
        if (err.response) {
          if (err.response.data) {
            if (err.response.data.message) {
              setError(err.response.data.message)
              console.log(error)
            }
          }
        }
       
      }
    }
    getNewAdmin()
  }, []);



  useEffect(() => {
    const getLocaton = async () => {
      try {
        let res = await axios.get('http://192.168.101.124:8000/api/profile/helper/select/location'
          , {
            headers: {
              Accept: "*/*",
              'Content-Type': 'multipart/form-data',
              Authorization: "Bearer " + token
            }
          });
        console.log(res)
        setLocationValue(res.data)
      } catch (err){
        console.log(err)
        if (err.response) {
          if (err.response.data) {
            if (err.response.data.message) {
              setLocationErr(err.response.data.message)
              console.log(error)
            }
          }
        }
       
      }
    }
    getLocaton()
  }, []);

  async function save(e) {
    e.preventDefault();
    try{
      let res = await axios.post('http://192.168.101.124:8000/api/update/admin/location',
        {
          name_old_id : oldAdmin,
          email_old : oldEmail,
          new_admin_id :newAdmin,
          location_id : location
        },{
          headers:{
            Accept: "*/*",
            'Content-Type': 'multipart/form-data',
            Authorization: "Bearer " + token
          }
        }
      );
      console.log(res);
      setSucses(res.data.message);
      setShowSucses(true);
      setTimeout(() => {
      setShowSucses(false);

      }, 6000);
    }catch(err){
      console.log(err)
      setErr(err.response.data.error);
      setshowErr(true)
      setTimeout(()=>{
        setshowErr(false);
        
       },6000);
    }
  }


  return (
    <div className="profile_update_formA">
      <h1 className="profile_update_formA_header">Update location Admin</h1>
      <form className="profile_update_form" onSubmit={save}>
        <div className="profile_update_formL">
          <div className="profile_update_form_group">
            <label className="profile_update_form_group_label" htmlFor="name">
              name of old admin
            </label>
           <select id="name" className="profile_update_form_group_input"
           value={oldAdmin}
           onChange={(e)=>{setOldAdmin(e.target.value)}}
           >
            {
              <option value="">Admins</option>
            }
            
             {
                    !adminLocationsErrors && adminLocations ?
                      adminLocations.map((adminLocation) =>{ return <option  value={adminLocation.id} >{adminLocation.name}</option>})
                      : adminLocationsErrors &&
                      <option disabled>{adminLocationsErrors}</option>
              
                  }  
           </select>
            
          </div>
          <div className="profile_update_form_group">
            <label className="profile_update_form_group_label" htmlFor="name1">
              email of old admin
            </label>
            <input
              type="text"
              id="name1"
              placeholder="enter old admin email ..."
              className="profile_update_form_group_input"
              value={oldEmail}
              onChange={(e)=>{setOldEmail(e.target.value)}}
            />
          </div>

          <div className="profile_update_form_group-inline">
            <div className="profile_update_form_group">
              <label
                className="profile_update_form_group_label"
                htmlFor="admin"
              >
                new admin
              </label>
              <select
                id="admin"
                style={{ color: "#aaa" }}
                className="profile_update_form_group_select"
                value={newAdmin}
                onChange={(e)=>setNewAdmin(e.target.value)}
              >
            
             {
                    !error && adminNewLocations ?
                      adminNewLocations.map((e) =>{ return <option  value={e.id} >{e.name}</option>})
                      : error &&
                      <option disabled>{error}</option>
              
                  }  
              </select>
            </div>

            <div className="profile_update_form_group">
              <label
                className="profile_update_form_group_label"
                htmlFor="admin"
              >
                location
              </label>
              <select
                id="admin"
                style={{ color: "#aaa" }}
                className="profile_update_form_group_select"
                value={location}
                onChange={(e)=>setLocation(e.target.value)}
              >
              {
                    !locationErr && locationValue ?
                      locationValue.map((e) =>{ return <option  value={e.id} >{e.name}</option>})
                      : locationErr &&
                      <option disabled>{locationErr}</option>
              
                  }  
              </select>
            </div>
          </div>
          <hr className="profile_update_form_group_hr" />

          <div className="profile_update_form_group_btn">
            <button
              type="submit"
              className="profile_update_form_group_btn_save"
            >
              Save
            </button>
          </div>
        </div>

        <div className="profile_update_formR">
          <div className="profile_update_p_container">
            <h2 className="profile_update_p_container_h2">DEAR OWNER :</h2>
            <h3 className="profile_update_p_container_h3">
              In order to remove any admin from the system, he must first be
              replaced by another admin to manage the place that the old admin
              was responsible for.
            </h3>
          </div>
        </div>
      </form>
    </div>
  );
}
