import { /* useContext, */ useEffect, useRef, useState } from 'react'
import img from '../Asset/Group 3055.jpg'
import imge from '../Asset/cartoon2.jpg'
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
/* import { Admen } from '../context/context'; */
import Cookies from 'universal-cookie';
import LodingScreen from '../components/laoding/laoding';
export default function Verify() {
  //stats
  const [otp, setOtp] = useState(Array(6).fill(''));
  //ref
  const inputRefs = useRef([]);
  //nav
  const nav = useNavigate();
  const cookie = new Cookies('');
  /* const admen = useContext(Admen); */
  //err
  const [err , setErr] = useState('');
    const [showErr , setshowErr] = useState(false);
  //laoding
  const [laoding, setLaoding] = useState(false);
  useEffect(() => {
    inputRefs.current[0].focus();
  }, []);
  const handleInputChange = (index, e) => {
    const value = e.target.value;
    setOtp((prevOtp) => {
      const newOtp = [...prevOtp];
      newOtp[index] = value;
      return newOtp;
    });
    if (!value && index > 0) {
      inputRefs.current[index - 1].focus();
    } else if (value && index < inputRefs.current.length - 1) {
      inputRefs.current[index + 1].focus();
    }
  };
  console.log(otp);


  async function submit(e) {
    e.preventDefault();
    setLaoding(true);
    try {
      let res = await axios.post('http://192.168.101.124:8000/api/password/code/check', {
        code: otp.join('')
      },
        {
          headers: {
            Accept: "*/*"
          }

        });
      setLaoding(false);
      console.log(res)
      nav('/Creat')
      let otp1 = otp.join('')
      cookie.set('code', otp1);
      /* admen.setCode({otp1}) */
    }
    catch (err) {
      setLaoding(false);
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
      {laoding && <LodingScreen />}
      <div>
        <div className="verifycontainer">
          <section className="verifycontent">
            <div className='verifyinput' >
              <div style={{
                display: 'flex',
                alignItems: "center"
              }} >
                <img className='VerifyLogo'  src={imge} alt="" />
                <div style={{ height: "20px", alignSelf: "start" }}>
                  <p className='VerifyTitle'>
                    Verify Your Email</p>
                  <p style={{
                    padding: "2px 37px",
                    color: "gray",
                    fontSize: "15px"
                  }}> Please Enter The Six Digit Code Sent  </p>
                  <p style={{
                    padding: "2px 37px",
                    color: "gray",
                    fontSize: "15px"
                  }}>
                    To Your Email.
                  </p>
                </div>
              </div>
              <form onSubmit={submit} className='verifyform'>
                <p className='VerifyLable'>Enter Code</p>
                <div className='verifyformcontent'>
                  {otp.map((_, index) => (
                    <input
                      maxLength='1'
                      className='vreifyinputform'
                      key={index}
                      ref={(el) => (inputRefs.current[index] = el)}
                      value={otp[index]}
                      onChange={(e) => handleInputChange(index, e)}
                      type='number'
                      required
                    />
                  ))}
                </div>
                <button className='Verifysubmit' type='submit'>vreify</button>
                {  <span style={{opacity:showErr? 1 : 0,transition:'opacity 2s ease-in-out'}} className='vreifyerr'>
                    <i  style={{marginLeft:"10px",marginRight:"10px"}} className="fa-solid fa-triangle-exclamation"></i> {err}</span>}
              </form>
            </div>
            <img className='verifyimg' src={img} alt="" />
          </section>
        </div>
      </div>
    </>
  )
}

