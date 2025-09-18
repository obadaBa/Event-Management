import { Link } from 'react-router-dom'
import svg from '../../Asset/Welcome page.svg'
export default function Welcome() {
    return (
        <div className="banner">
            <img className='background' src={svg} alt="" />
            <div className="content">
                <h1 className='WelcomeTitle'>Welcome Back !</h1>
                <p className='text' >Keep connected with us please<br />login with your account</p>
                <Link to='/login' className='btn' >sinin</Link>
            </div>
        </div>

    )
}