import { LiaAudioDescriptionSolid } from "react-icons/lia";
import { BsPersonVcardFill } from "react-icons/bs";
import { FaCoins } from "react-icons/fa6";
export default function ViewFoodDetails({setEditFood, data}){
    return(
        <div className="DetailsLocationFirst">
        <section className="Edait">
          <p className="DetailsInformatoinLocationTitle"> Details</p>
          <button onClick={()=>setEditFood(false)} className="BtnEdait"> Edit</button>
        </section>
        <div className="DetalsContentFood">
            <section className="DetalsFile">
            <BsPersonVcardFill style={{color:"#1495cf"}} className="BsPersonVcardFill" />
            <p className="descriptionDrink"> {data.name}</p>
            <p className="TitleFileFood">name</p>
            </section>
            <div className="lineDetals"></div>

            <section className="DetalsFile">
            <FaCoins style={{color:"#f88d19"}} className="BsPersonVcardFill" />
            <p className="descriptionDrink"> {data.price}</p>
            <p className="TitleFileFood"> price</p>
            </section>
            <div className="lineDetals"></div>

            <section className="DetalsFile">
            <LiaAudioDescriptionSolid style={{color:"a71e4a" , fontSize:"50px"}} className="BsPersonVcardFill" />
            <p className="descriptionDrink"> {data.description}</p>
            <p className="TitleFileFood">description</p>
            </section>
            
          </div>
      </div>

    )
}