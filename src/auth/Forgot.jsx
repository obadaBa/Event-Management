import { useState } from 'react'
import img from '../Asset/Group 3055.jpg'
import imge from '../Asset/cartoon1.jpg'
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import LodingScreen from '../components/laoding/laoding';
/* import { Link } from 'react-router-dom' */
export default function Forgot() {
    //stats
    const [form, setForm] = useState({
        ForgotPassword: ''
    });
    //nav
    const nav = useNavigate();
    //err
    const [err , setErr] = useState('');
    const [showErr , setshowErr] = useState(false);
    //loading
    const [laoding , setLaoding] = useState(false);
    //functions
    function handelFormChange(e) {
        setForm({ ...form, [e.target.name]: e.target.value });
    }
    console.log(form);
    async function submet(e) {
        e.preventDefault();
        setLaoding(true);
        try {
            let res = await axios.post('http://192.168.101.124:8000/api/password/email', {
               email: form.ForgotPassword
            },
               {
                    headers: {
                        Accept: "*/*"
                    }
                });
                setLaoding(false);
            console.log(res);
            nav('/verify');

        } catch (err) {
            setLaoding(false);
            console.log(err);
            if(err.response.data.status_code === 422){
            setErr(err.response.data.error);
            setshowErr(true)
           }else{
            setErr('Internal Server Err');
            setshowErr(true)
           }
           setTimeout(()=>{
            setshowErr(false);
            
           },6000);
        }


    }
    return (
        <>
        {laoding && <LodingScreen/>}
        <div className="forgotcontainer">
            <section className="forgotcontent">
                <div className='forgotinput' >
                    <div style={{
                        display: 'flex',
                        alignItems: "center"
                    }} >
                        <img className='forgotLogo' src={imge} alt="" />
                        <div style={{ height: "20px", alignSelf: "start" }}>
                            <p className='forgotTitle'>
                                Forgot password</p>
                            <p style={{
                                padding: "2px 37px",
                                color: "gray",
                                fontSize: "15px"
                            }}> pleas Enter your Email Address  </p>
                            <p style={{
                                padding: "2px 37px",
                                color: "gray",
                                fontSize: "15px"
                            }}>
                                To Reseive Verification Code
                            </p>
                        </div>
                    </div>
                    <form onSubmit={submet} className='forgotform' >
                        <label className='labelforgot' htmlFor="3">
                            Email
                        </label>
                        <div
                            className='creatinputform'>
                            <input
                                className='inputinline'
                                value={form.ForgotPassword}
                                name='ForgotPassword'
                                onChange={handelFormChange}
                                id='3'
                                type='email'
                                placeholder='Enter your email'
                            />
                            <div className='iconbotunforgot'>
                                <i className="fa-sharp fa-solid fa-envelope"></i>
                            </div>
                        </div>
                        <button className='forgotsubmit' type='submit'>send</button>
                       {  <span style={{opacity:showErr? 1 : 0,transition:'opacity 2s ease-in-out '}} className='forgoterr'>{err}</span>}
                    </form>

                </div>
                <img className='forgotimg' src={img} alt="" />
            </section>

        </div>
        </>
    );
}