import { useState } from "react";
import img from '../Asset/Group 3055.jpg'
import { Link, useNavigate } from "react-router-dom";
import imge from '../Asset/icons8-google-240.png'
import img2 from '../Asset/12.png'
import axios from "axios";
import LodingScreen from "../components/laoding/laoding";
import Cookies from "universal-cookie";
export default function Login(){
    const cookie = new Cookies('');
    const [form , setForm] = useState({
     email: '',        
     password: ''
    });
    const [visible, setVisible] = useState(false);
    const nav = useNavigate();
    const [loading , setLoading] = useState(false);
    const [err , setErr] = useState('');
    const [showErr , setshowErr] = useState(false);
    function handleChange(e){
        setForm({...form, [e.target.name]: e.target.value})
    }
    async function submit(e){
        e.preventDefault();
        try{
            setLoading(true);
            let res = await axios.post('http://192.168.101.124:8000/api/login/admin',{
                email:form.email,
                password:form.password
            },{
                headers:{
                    Accept:'*/*'
                }
            });
            setLoading(false);
            console.log(res);
            nav('/')
            let token = res.data.token;
            cookie.set('Barer',token);
        }catch(err){
            setLoading(false);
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
            console.log(err);
        }
    }
 /*  async  function loginWithGoogle(){
    try{
        setLoading(true);
        let res2 = await axios.get('http://192.168.101.124:8000/api/auth/google',{
            headers:{
                Accept:''
            }
        });
        setLoading(false)
        console.log(res2);
    }catch(error){
        setLoading(false);
        console.log(error);
    }

    } */
/*     console.log(form) */
    return( 
        <>
{loading && <LodingScreen/>}
    <div className="Logincontainer">
    <section className="Logincontent">
        <div className='Logininput'>
        <img className="LoginGroup2" src={img2} alt="" />
            <div className="LoginGroup1">
                <p className="LoginHeader"> Login to Your Account </p>
                <form className="LoginForm" action="" onSubmit={submit} >
                  <label className="LoginLabel" htmlFor="5">
                            Email
                        </label>
                    <div className="InputContainer">
                    <input 
                    value={form.email}
                    onChange={handleChange}
                    name = "email"
                    className="InputLoginForm"
                     type="5"
                     placeholder="Enter your Email"
                     id="email"
                      />
                    <div className='IconEmailInputLogin'>
                                <i className="fa-sharp fa-solid fa-envelope"></i>
                            </div>
                    </div>

                    <label className="LoginLabel" htmlFor="6">
                            Password
                        </label>
                    <div className="InputContainer2">
                    <input 
                    name= "password"
                    value={form.password}
                    onChange={handleChange}
                    className="InputLoginForm"
                     type= {visible ? "text" : "password" }
                     placeholder="Enter your Password"
                     id="6"
                      />
                   <div onClick={(e) => setVisible(!visible)} className='IconEmailInputLogin'>
                                    {visible ? <i className='fa-solid fa-eye'></i> : <i className="fa-sharp fa-solid fa-eye-slash"></i>}
                                </div>
                    </div>
                    <Link to= '/forgot' className="ForgotLink">forgot password</Link>
                    <div style={{height:"30px"}}></div>
                   <button className="LogInSubmit" type="submit">Log In</button>
                   <div style={{display:"flex",marginBottom:"20px"}}>
                   <div className="OrLine"></div>
                    <p className="or">or</p>
                    <div className="OrLine2"></div>
                   </div>
                   <a href={`http://192.168.101.124:8000/api/web/auth/google`} className="LoginGoogle">
                    <img className="GoogleLogo" src={imge} alt="" />
                    <p className="GoogleText">Log in with Google</p>
                   </a>
                   {  <span style={{opacity:showErr? 1 : 0,transition:'opacity 2s ease-in-out'}} className='LoginErr'>
                    <i  style={{marginLeft:"10px",marginRight:"10px"}} className="fa-solid fa-triangle-exclamation"></i> {err}</span>}
                </form>
               
            </div>
            
           </div>
        <img className='Loginimg' src={img} alt="" />
    </section>
</div>
</>)
}