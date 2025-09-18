import axios from "axios";
import { useState } from "react";
import Cookies from "universal-cookie";

export default function Profile_wallet({setErr , setshowErr , setSucses , setShowSucses}) {
  const[email, setEmail] = useState()
  const[value, setValue] = useState()
  const cookie = new Cookies('');
  const token = cookie.get('Barer');
  async function save(e) {
    e.preventDefault();
   try{
     let res = await axios.post('http://192.168.101.124:8000/api/recharge/user/wallet',
       {
        
         email: email,
         value:value
     },{
      headers:{
       Accept: "application/json",
       Authorization: "Bearer " + token
      }
     })
     console.log(res)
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
  return (
    <div className="profile_wallet_formA">
      <h1 className="profile_wallet_formA_header">
        Recharge the user's wallet
      </h1>
      <form onSubmit={save} className="profile_wallet_form">
        <div className="profile_wallet_formL">
          <div className="profile_wallet_form_group">
            <label className="profile_wallet_form_group_label" htmlFor="name">
              email of user
            </label>
            <input
              value={email}
              onChange={(e)=>{setEmail(e.target.value)}}
              type="email"
              id="name"
              placeholder="enter user email ..."
              className="profile_wallet_form_group_input"
            />
          </div>
          <div className="profile_wallet_form_group">
            <label className="profile_wallet_form_group_label" htmlFor="name">
              value
            </label>
            <input
              value={value}
              onChange={(e)=>{setValue(e.target.value)}}
              type="text"
              id="name"
              placeholder="enter the currency value ..."
              className="profile_wallet_form_group_input"
            />
          </div>

          <hr className="profile_wallet_form_group_hr" />

          <div className="profile_wallet_form_group_btn">
            <button
              type="submit"
              className="profile_wallet_form_group_btn_save"
            >
              Save
            </button>
          </div>
        </div>

        <div className="profile_wallet_formR">
          <div className="profile_wallet_p_container">
            <h2 className="profile_wallet_p_container_h2">DEAR OWNER :</h2>
            <h3 className="profile_wallet_p_container_h3">
              To recharge any user’s wallet, you must take into consideration
              that the policy of recharging or recharging the wallet is carried
              out using only one and only one currency, which is the Syrian
              pound.
            </h3>
          </div>
        </div>
      </form>
    </div>
  );
}

