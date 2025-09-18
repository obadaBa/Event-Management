import axios from "axios";
import { useEffect, useState } from "react";
import { FaCamera } from "react-icons/fa";
import { MdArrowBackIosNew } from "react-icons/md";
import { PiWarningDiamond } from "react-icons/pi";
import Cookies from "universal-cookie";
export default function Location_Add_New({ setShowPoup }) {
  const [name, setName] = useState('');
  const [governorate, setGovernorate] = useState('');
  const [address, setAddress] = useState('');
  const [admin, setAdmin] = useState('');
  const [logo, setLogo] = useState('');
  const [photo1, setPhot1] = useState('');
  const [photo2, setPhot2] = useState('');
  const [photo3, setPhot3] = useState('');
  const [host, setHost] = useState('');
  const [openHour, setOpenHour] = useState('');
  const [openMinute, setOpenMinute] = useState('');
  const [openTime, setOpenTime] = useState('AM');
  const [closeHour, setCloseHour] = useState('');
  const [closeMinute, setCloseMinute] = useState('');
  const [closeTime, setCloseTime] = useState('AM');
  const [capacity, setCapacity] = useState('');
  const [price, setPrice] = useState('');
  const [adminLocations, setAdminLocations] = useState([]);
  const [adminLocationsErrors, setAdminLocationsErrors] = useState(null);
  const [err, setErr] = useState(null);
  const [showErr , setshowErr] = useState(false);
  const [sucses , setSucses] = useState('')
  const [showSucses , setShowSucses] = useState(false);
  const hosts = [
    {
      id: 1,
      name: 'Resturant'
    },
    {
      id: 2,
      name: 'Cafe'
    },
    {
      id: 3,
      name: 'Bar'
    },
    {
      id: 4,
      name: 'Lounge'
    },
    {
      id: 5,
      name: 'Park'
    },
    {
      id: 6,
      name: 'Theater'
    },
    {
      id: 7,
      name: 'Stadium'
    },
  ];

  const governorates = ['Damscus','Homs','Tartus','Alepo','Suwayda','Daraa','Raqqa']
  const cookie = new Cookies('');
  const token = cookie.get('Barer');

  async function add(e) {
    e.preventDefault();
    const formDta = new FormData();
    formDta.append('name', name);
    formDta.append('governorate', governorate);
    formDta.append('address', address);
    formDta.append('admin', admin);
    formDta.append('logo', logo);
    formDta.append('photo_1', photo1);
    formDta.append('photo_2', photo2);
    formDta.append('photo_3', photo3);
    formDta.append('host', host);
    formDta.append('open', `${openHour}:${openMinute} ${openTime}`);
    formDta.append('close', `${closeHour}:${closeMinute} ${closeTime}`);
    formDta.append('capacity', capacity);
    formDta.append('price', price);
    try {
      let res = await axios.post('http://192.168.101.124:8000/api/add/location',
        formDta
        , {
          headers: {
            Accept: "*/*",
            'Content-Type': 'multipart/form-data',
            Authorization: "Bearer " + token
          }
        });
      console.log(res);
      setShowPoup(false);
      setSucses(res.data.message);
      setShowSucses(true);
      setTimeout(() => {
          setShowSucses(false);

      }, 6000);
    } catch (err) {
      console.log(err);
      setErr(err.response.data.error)
    setshowErr(true)
    setTimeout(()=>{
      setshowErr(false);
      
     },6000);
    }
  }

  useEffect(() => {
    const getLocations = async () => {
      try {
        let res = await axios.get('http://192.168.101.124:8000/api/get/location/available/admins'
          , {
            headers: {
              Accept: "*/*",
              'Content-Type': 'multipart/form-data',
              Authorization: "Bearer " + token
            }
          });
        console.log(res.data)
        setAdminLocations(res.data)
      } catch (err){
        if (err.response) {
          if (err.response.data) {
            if (err.response.data.message) {
              setAdminLocationsErrors(err.response.data.message)
              
            }
          }
        }
       
      }
    }
    getLocations()
  }, []);

 

  return (
    <div className="location_add_new_screen">
      <div className="location_add_new">
        <div className="location_add_new_header">
          <button onClick={() => { setShowPoup(false) }} type="button" className="location_add_new_header_back_btn">
            <MdArrowBackIosNew size="2rem" />
          </button>
          <h2 className="location_add_new_header_h2">Add New Location</h2>
        </div>
        {  <span style={{opacity:showErr? 2 : 0,transition:'opacity 2s ease-in-out'}} className='Erradd'>
        <i  style={{marginLeft:"10px",marginRight:"10px"}} className="fa-solid fa-triangle-exclamation"></i> {err}</span>}
        {  <span style={{opacity:showSucses? 2 : 0,transition:'opacity 2s ease-in-out'}} className='blocksucsses'>
            <i  style={{marginLeft:"10px",marginRight:"10px"}} className="fa-solid fa-triangle-exclamation"></i> {sucses}</span>}
             
             {/* ******************************************** */}

        <form className="location_add_new_form" onSubmit={add}>
          <div className="location_add_new_formL">
            <div className="location_add_new_form_group">
              <label className="location_add_new_form_group_label" htmlFor="name">
                name
              </label>
              <input
                type="text"
                id="name"
                placeholder="enter your location name ..."
                className="location_add_new_form_group_input"
                value={name}
                onChange={(e) => setName(e.target.value)}
              />
            </div>
            <div className="location_add_new_form_group">
              <label
                className="location_add_new_form_group_label"
                htmlFor="governorate"
              >
                governorate{" "}
                <span className="location_add_new_form_group_label_redmsg mlft55">
                  <PiWarningDiamond
                    size="1.4rem"
                    style={{ translate: "-10px 5px" }}
                  />
                  only in syria
                </span>
              </label>
              <select
                id="governorate"
                style={{ color: "#aaa" }}
                className="location_add_new_form_group_input"
                onChange={(e) => setGovernorate(e.target.value)}
              >
               {
                governorates.map( (governorate) => { 
                  return <option value={governorate}>{governorate}</option>
                })
               }
              </select>
            </div>
            <div className="location_add_new_form_group-inline">
              <div className="location_add_new_form_group">
                <label
                  className="location_add_new_form_group_label"
                  htmlFor="address"
                >
                  address
                </label>
                <input
                  type="text"
                  id="address"
                  placeholder="location address ..."
                  className="location_add_new_form_group_input"
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                />
              </div>
              <div className="location_add_new_form_group">
                <label
                  className="location_add_new_form_group_label"
                  htmlFor="price"
                >
                  price
                  <span className="location_add_new_form_group_label_redmsg">
                    <PiWarningDiamond
                      size="1.4rem"
                      style={{ translate: "-10px 5px" }}
                    />
                    per hour
                  </span>
                </label>
                <input
                  type="text"
                  id="price"
                  placeholder="location price ..."
                  className="location_add_new_form_group_input"
                  value={price}
                  onChange={(e) => setPrice(e.target.value)}
                />
              </div>
            </div>
            <div className="location_add_new_form_group-inline">
              <div className="location_add_new_form_group">
                <label
                  className="location_add_new_form_group_label"
                  htmlFor="admen"
                >
                  admin of location
                </label>
                <select
                  id="admen"
               /*    name="admin" */
                  style={{ color: "#aaa" }}
                  className="location_add_new_form_group_input"
                  value={admin}
                  onChange={(e) => setAdmin(e.target.value)}
                >
                  {
                    !adminLocationsErrors && adminLocations ?
                      adminLocations.map((adminLocation) =>{ return <option  value={adminLocation.id} >{adminLocation.name}</option>})
                      : adminLocationsErrors &&
                      <option disabled>{adminLocationsErrors}</option>
                  }
                </select>
              </div>

              <div className="location_add_new_form_group">
                <label
                  className="location_add_new_form_group_label"
                  htmlFor="admin"
                >
                  Host
                </label>
                <select
                  id="host"
                  style={{ color: "#aaa" }}
                  className="location_add_new_form_group_input"
                  onChange={(e) => setHost(e.target.value)}
                >
                  {
                    hosts.map((host) => {
                      return <option value={host.id}>{host.name}</option>
                    })
                  }
                </select>
              </div>
            </div>
          </div>

          <div className="location_add_new_formR">
            <div className="location_add_new_form_group-inline">
              <div className="location_add_new_form_group">
                <label
                  className="location_add_new_form_group_label"
                  htmlFor="logo"
                >
                  logo
                </label>
                <div className="location_add_new_form_group_input_file_container">
                  <div className="location_add_new_form_group_input_file1">
                    <div className="location_add_new_form_group_input_file_icon_container">
                      <span className="location_add_new_form_group_input_file_icon">
                        <FaCamera />
                      </span>
                    </div>
                  </div>
                  <input
                    type="file"
                    className="location_add_new_form_group_input_file_file"
                    id="logo"
                    placeholder={logo ? 'selected' : "logo path..."}
                    onChange={(e) => {
                      if (e.target.files[0]) {
                        setLogo(e.target.files[0])
                      }
                    }}
                  />
                </div>
              </div>
              <div className="location_add_new_form_group">
                <label
                  className="location_add_new_form_group_label"
                  htmlFor="first-photo"
                >
                  first photo
                </label>
                <div className="location_add_new_form_group_input_file_container">
                  <div className="location_add_new_form_group_input_file2">
                    <div className="location_add_new_form_group_input_file_icon_container">
                      <span className="location_add_new_form_group_input_file_icon">
                        <FaCamera />
                      </span>
                    </div>
                  </div>
                  <input
                    type="file"
                    className="location_add_new_form_group_input_file_file"
                    id="logo1"
                    placeholder="1 photo path..."
                    onChange={(e) => {
                      if (e.target.files[0]) {
                        setPhot1(e.target.files[0])
                      }
                    }}
                  />
                </div>
              </div>
            </div>
            <div className="location_add_new_form_group-inline">
              <div className="location_add_new_form_group">
                <label
                  className="location_add_new_form_group_label"
                  htmlFor="second-photo"
                >
                  second photo
                </label>
                <div className="location_add_new_form_group_input_file_container">
                  <div className="location_add_new_form_group_input_file3">
                    <div className="location_add_new_form_group_input_file_icon_container">
                      <span className="location_add_new_form_group_input_file_icon">
                        <FaCamera />
                      </span>
                    </div>
                  </div>
                  <input
                    type="file"
                    className="location_add_new_form_group_input_file_file"
                    id="logo2"
                    placeholder="2 photo path..."
                    onChange={(e) => {
                      if (e.target.files[0]) {
                        setPhot2(e.target.files[0])
                      }
                    }}
                  />
                </div>
              </div>
              <div className="location_add_new_form_group">
                <label
                  className="location_add_new_form_group_label"
                  htmlFor="third-photo"
                >
                  third photo
                </label>
                <div className="location_add_new_form_group_input_file_container">
                  <div className="location_add_new_form_group_input_file4">
                    <div className="location_add_new_form_group_input_file_icon_container">
                      <span className="location_add_new_form_group_input_file_icon">
                        <FaCamera />
                      </span>
                    </div>
                  </div>
                  <input
                    type="file"
                    className="location_add_new_form_group_input_file_file"
                    id="logo3"
                    placeholder="3 photo path..."
                    onChange={(e) => {
                      if (e.target.files[0]) {
                        setPhot3(e.target.files[0])
                      }
                    }}
                  />
                </div>
              </div>
            </div>
            <div className="location_add_new_form_group-inline">
              <div className="location_add_new_form_group">
                <label
                  className="location_add_new_form_group_label"
                  htmlFor="open"
                >
                  open
                </label>
                <div className="location_add_new_form_group_input">
                  <input
                    type="number"
                    max={12}
                    min={0}
                    id="open"
                    placeholder="00"
                    className="time-format"
                    value={openHour}
                    onChange={(e) => setOpenHour(e.target.value)}
                  />
                  <span style={{ color: 'black' }}>:</span>
                  <input
                    type="number"
                    max={60}
                    min={0}
                    id="open"
                    placeholder="00"
                    className="time-format"
                    value={openMinute}
                    onChange={(e) => setOpenMinute(e.target.value)}
                  />
                  <select name="open-time" id="open-time" onChange={(e) => setOpenTime(e.target.value)}>
                    <option value="AM">AM</option>
                    <option value="PM">PM</option>
                  </select>
                </div>

              </div>
              <div className="location_add_new_form_group">
                <label
                  className="location_add_new_form_group_label"
                  htmlFor="close"
                >
                  close
                </label>
                <div className="location_add_new_form_group_input">
                  <input
                    type="number"
                    max={12}
                    min={0}
                    id="close"
                    placeholder="00"
                    className="time-format"
                    value={closeHour}
                    onChange={(e) => setCloseHour(e.target.value)}
                  />
                  <span style={{ color: 'black' }}>:</span>
                  <input
                    type="number"
                    max={60}
                    min={0}
                    id="close"
                    placeholder="00"
                    className="time-format"
                    value={closeMinute}
                    onChange={(e) => setCloseMinute(e.target.value)}
                  />
                  <select name="close-time" id="close-time" onChange={(e) => setCloseTime(e.target.value)}>
                    <option value="AM">AM</option>
                    <option value="PM">PM</option>
                  </select>
                </div>
              </div>
            </div>
            <div className="location_add_new_form_group-inline">
              <div className="location_add_new_form_group">
                <label
                  className="location_add_new_form_group_label"
                  htmlFor="capacity"
                >
                  capacity
                </label>
                <input
                  type="text"
                  id="capacity"
                  placeholder="location capacity..."
                  className="location_add_new_form_group_input"
                  value={capacity}
                  onChange={(e) => setCapacity(e.target.value)}
                />
              </div>
              <div className="location_add_new_form_group_btn">
                <button
                  type="submit"
                  className="location_add_new_form_group_btn_save"
                >
                  Save
                </button>
              </div>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
}
