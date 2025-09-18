import { RiFilePaper2Fill } from "react-icons/ri";
import { MdPointOfSale } from "react-icons/md";
export default function StaticFoodContainer({data}){
    return(
        <>
        <div className="FoodDate">
                <div className="smallScuewer">
                <RiFilePaper2Fill className="RiFilePaper2Fill" />
                <div className="LineDate"></div>
                <p className="NumberDate ">{data.days} <p className="martop">days</p></p>
                </div>
                <div style={{display:"block"}}>
                <p className="FoodRegisterationDate">Food registeration date</p>
              <div style={{display:"flex"}}>
              <p className="FoodRegisterationDateValue"> {data.date}</p>
             
              </div>
                </div>
               
                
              </div>

              <div className="FoodDate sale">
                <div className="smallScuewer sale2">
                <MdPointOfSale style={{color:"#EA7F6B"}}  className="RiFilePaper2Fill " />
                <div  style={{background:"#EA7F6B"}} className="LineDate"></div>
                <p  style={{color:"#EA7F6B"}} className="NumberDate ">{data.total_orders} <p className="martop">days</p></p>
                </div>
                <div style={{display:"block", width:"100%"}}>
                <p className="FoodRegisterationDate">Food sales</p>
              <div style={{display:"flex", width:"100%" }}>
              <p className="FoodRegisterationDateValue1">{data.total_quantity}</p>
              <p className="FoodRegisterationDateValue1"><p> sales  :  </p>{data.total_sales}</p>
              </div>
                </div>
               
                
              </div>
        
        </>
        
    )
}