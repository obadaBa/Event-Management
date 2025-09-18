import { GrMapLocation } from "react-icons/gr";
import { BiCategory } from "react-icons/bi";
export default function GeneralAccessory({data}){
    return(
        <div className="GeneralInformatoinFood">
        <div className="GeneralInformatoinFoodContentpart1">
        <p className="GeneralInformatoinFoodContentpart1Governote"> <BiCategory className="GrMapLocation sz" /> Accessory Category :  <p className="mf">{data.accessory_category}</p></p>
        <p className="GeneralInformatoinFoodContentpart1Governote"> <GrMapLocation className="GrMapLocation sz" /> Warehouse :  <p className="mf"> {data.ware_house}</p></p>
        </div>
       </div>
    )
}