import { BsBackpack4 } from "react-icons/bs";
import { GrMapLocation } from "react-icons/gr";
import { IoFastFoodOutline } from "react-icons/io5";
import { RiDrinksLine } from "react-icons/ri";
import { RiCalendarEventLine } from "react-icons/ri";
import { Link } from "react-router-dom";
export default function Services({ data, icon, line ,border }) {
    const icons = [<GrMapLocation style={{ color: "#24aefc" }} />, <IoFastFoodOutline style={{color:"#3b4856"}} />, <RiDrinksLine style={{color:"#9eadbc"}} />, <BsBackpack4 style={{ color: "#f081b5" }} />, <RiCalendarEventLine  style={{color:"#b64c80"}}/>]
    const lines = [<div style={{ border:"solid 0.5px", width: "35%", background: "#83bedf", height: "2px", marginLeft: "10px" }}></div>, <div style={{  border:"solid 0.5px", width: "22%", background: "#83bedf", height: "1.5px", marginLeft: "10px" }}></div>, <div style={{  border:"solid 0.5px", width: "27%", background: "#83bedf", height: "2px", marginLeft: "10px" }}></div>, <div style={{  border:"solid 0.5px", width: "42%", background: "#83bedf", height: "2.0px", marginLeft: "10px" }}></div>, <div style={{  border:"solid 0.5px", width: "26%", background: "#83bedf", height: "2.5px", marginLeft: "10px" }}></div>,]
   const borders = ['firstBorder','secondeBorder','thirdBorder','forthBorder','fifthBorder'];
   const path = ["/Locations","/Foods","/Drinks","/Accessory"];
    return (
      <Link to={path[line]}>
        <div className={"Service " + borders[border]}>
            <p className="ServiceTitle">
                {data.description}
            </p>
            {lines[line]}
            <div style={{ display: "flex", justifyContent: "space-between", marginTop: "15px" }}>
                <div className="iconService">
                    {icons[icon]}
                </div>
                <p className="ServiceCount" >{data.number}</p>
            </div>

        </div>
        </Link>
    )
}