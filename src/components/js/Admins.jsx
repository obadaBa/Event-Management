import Cookies from 'universal-cookie';
import { useContext, useEffect, useState } from 'react';
import axios from 'axios';
import { Admen } from '../../context/context';
export default function Admins() {

  const AdminCard = ({ e }) => {
    return (
      <div className="AdminContent">
        <div style={{ display: "flex", justifyContent: "space-evenly" }}>
          <img className='AdminImg' src={e.profile_picture} alt="" />
          <div style={{ display: "block" }}>
            <p className='AdminName'>{e.name}</p>
            <p className='AbminEmail'> <i className="fa-sharp fa-solid fa-envelope"></i> {e.email}</p>
          </div>
        </div>
        
      </div>
    )
  }
  const { searchs, filter } = useContext(Admen);
  console.log(filter)
  const [admins, setAdmins] = useState([]);
  const cookie = new Cookies('');
  const token = cookie.get('Barer');
  useEffect(() => {
    axios.get('http://192.168.101.124:8000/api/web/home/admins', {
      headers: {
        Accept: "application/json",
        Authorization: "Bearer " + token
      }
    })
      .then((data) => setAdmins(data.data))
      .catch((err) => console.log(err))
  },[])
  const showAdmins =  admins.map((e, index) => (
    <AdminCard e={e} key={index} />
  ));


  return (
    <div className="Admins">
      <p style={{ background: "white", position: "fixed", top: "64%", paddingBottom: "0px", width: "100%" }}>Admins</p>
      {
        searchs.search && filter ? filter.map((e, index) => (
          <AdminCard e={e} />
        )) :
        showAdmins
      
      }

    </div>

  )
}