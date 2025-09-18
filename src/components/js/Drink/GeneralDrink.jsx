import { BiCategory } from "react-icons/bi";
export default function GeneralDrink({data}){
    return(
<div className="GeneralInformatoinDrink">
        <div className="GeneralInformatoinDrinkContentpart1">
        <p className="GeneralInformatoinDrinkContentpart1"> <BiCategory className="GrMapLocation sz" /> Food Category :  <p className="mf">{data.drink_category}</p></p>
       
        </div>
       </div>
    )
    
}