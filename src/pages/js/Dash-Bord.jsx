import { Outlet } from "react-router-dom";
import SaidBar from "../../components/js/SaidBar";

export default function DashBord(){
    return(
        <div className="homeContainer">
              <SaidBar />
             <Outlet/>
        </div>
       
    )
}