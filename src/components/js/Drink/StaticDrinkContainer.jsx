import { RiFilePaper2Fill } from "react-icons/ri";
import { MdPointOfSale } from "react-icons/md";
export default function StaticDrinkContainer({data}){
    return(
        <>
         <div className="FoodDate">
          <div className="smallScuewer">
          <RiFilePaper2Fill className="RiFilePaper2Fill" />
          <div className="LineDate"></div>
          <p className="NumberDate ">{data.days} <p className="martop">days</p></p>
          </div>
          <div style={{display:"block"}}>
          <p className="FoodRegisterationDate">Drink registeration date</p>
        <div style={{display:"flex"}}>
        <p className="FoodRegisterationDateValue">{data.date}</p>
        
        </div>
          </div>
         
          
        </div>







        <div className="FoodDate sale">
          <div className="smallScuewer sale2">
          <MdPointOfSale style={{color:"#EA7F6B"}}  className="RiFilePaper2Fill " />
          <div  style={{background:"#EA7F6B"}} className="LineDate"></div>
          <p  style={{color:"#EA7F6B"}} className="NumberDate ">{data.total_orders} <p className="martop">orders</p></p>
          </div>
          <div style={{display:"block"}}>
          <p className="FoodRegisterationDate">Drink sales</p>
        <div style={{display:"flex"}}>
        <p className="FoodRegisterationDateValue">{data.total_orders}</p>
        
        </div>
          </div>
         
          
        </div>
       
        </>
    )
}