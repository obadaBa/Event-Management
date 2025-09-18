export default function Header({props ,  setShowPop}){
    return(
        <div className="HomeHeder">
                    <img onClick={()=>{setShowPop(true)}} className="AdmenLogo" src = {props.profile_picture} alt="" />
                    <div className=" HomeTitle">
                        <p className="HomeAdmenName">{props.user_name}</p>
                        <p className="HomeWelcome">Welcome back!</p>
                    </div>
                </div>
    )
}