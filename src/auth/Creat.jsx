import { /* useContext */ useState } from 'react'
import img from '../Asset/Group 3055.jpg'
import imge from '../Asset/cartoon3.jpg'
import axios from 'axios';
/* import { Admen } from '../context/context'; */
import Cookies from 'universal-cookie';
import { useNavigate } from 'react-router-dom';
import LodingScreen from '../components/laoding/laoding';
export default function Createe() {
    //stats
    const [form, SetForm] = useState({
        NewPassword: '',
        ConfirmPassword: ''

    });
    const [visible, setVisible] = useState(false);
    const [clicked1, setClicked1] = useState(false);
    const [clicked2, setClicked2] = useState(false);
    //err
    const [err , setErr] = useState('');
    const [showErr , setshowErr] = useState(false);
    //nav
    const nav = useNavigate();
    //laoding
    const [laoding , setLoading] = useState(false);
    /*   const admen = useContext(Admen); */
    /*  const codee = admen.code.otp1; */
    const cookie = new Cookies('')
    const codee = cookie.get('code')
    console.log("o", codee)
    let x = JSON.stringify(codee)
    console.log("x", x)



    function handelFormChange(e) {
        SetForm({ ...form, [e.target.name]: e.target.value });
    }
    console.log(form);
    function handleClick1() {
        setClicked1(true);
        setClicked2(false);
    };
    function handleClick2() {
        setClicked1(false);
        setClicked2(true);
    };
    async function submit(e) {
        e.preventDefault();
        setLoading(true);
        try {
            let res = await axios.post('http://192.168.101.124:8000/api/password/reset',
                {
                    code: x,
                    password: form.NewPassword,
                    password_confirmation: form.ConfirmPassword

                }, {
                headers: {
                    Accept: "*/*"
                }
            }
            );
            setLoading(false);
            console.log(res)
             nav('/login');
        }
        catch (err) {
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
    return (
        <>
        {laoding && <LodingScreen/>}
        <div>
            <div className="creatcontainer">
                <section className="creatcontent">
                    <div className='creatinput'>
                        <div style={{
                            display: 'flex',
                            alignItems: "center"
                        }} >
                            <img className='CreatLogo'src={imge} alt="" />
                            <div style={{ height: "20px", alignSelf: "start" }}>
                                <p className='CreatTitle'>
                                    Create New password</p>
                                <p style={{
                                    padding: "2px 37px",
                                    color: "gray",
                                    fontSize: "15px"
                                }}> Your New Password Must Be Different From  </p>
                                <p style={{
                                    padding: "2px 37px",
                                    color: "gray",
                                    fontSize: "15px"
                                }}>
                                    Previously Used Password.
                                </p>
                            </div>
                        </div>
                        <form onSubmit={submit} className='creatform' >
                            <label className='CreatLable' htmlFor="2">
                                New Password
                            </label>
                            <div
                                style={{ border: clicked1 ? ' 2px solid black' : 'none' }}
                                onClick={handleClick1}
                                className='creatinputform'>
                                <input
                                    className='inputinline'
                                    value={form.NewPassword}
                                    onChange={handelFormChange}
                                    name='NewPassword'
                                    id='2'
                                    type={visible ? "text" : "password"}
                                    placeholder='Enter your password'
                                />
                                <div onClick={(e) => setVisible(!visible)} className='iconbotuncreat'>
                                    {visible ? <i className='fa-solid fa-eye'></i> : <i className="fa-sharp fa-solid fa-eye-slash"></i>}
                                </div>
                            </div>
                            <label className='CreatLable' htmlFor="3">
                                Confirm Password
                            </label>
                            <div style={{ border: clicked2 ? ' 2px solid black' : 'none' }} onClick={handleClick2} className='creatinputform'>
                                <input
                                    className='inputinline'
                                    value={form.ConfirmPassword}
                                    onChange={handelFormChange}
                                    name='ConfirmPassword'
                                    id='3'
                                    type={visible ? "text" : "password"}
                                    placeholder='Enter your Confirm Password'
                                />
                                <div onClick={(e) => setVisible(!visible)} className='iconbotuncreat'>
                                    {visible ? <i className='fa-solid fa-eye'></i> : <i className="fa-sharp fa-solid fa-eye-slash"></i>}

                                </div>
                            </div>
                            <button className='creatsubmit' type='submit'>Save</button>
                            {  <span style={{opacity:showErr? 1 : 0,transition:'opacity 2s ease-in-out'}} className='createrr'>
                    <i  style={{marginLeft:"10px",marginRight:"10px"}} className="fa-solid fa-triangle-exclamation"></i> {err}</span>}
                        </form>
                    </div>
                    <img className='creatimg' src={img} alt="" />
                </section>

            </div>
        </div>
        </>
    );
}
