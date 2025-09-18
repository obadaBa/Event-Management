import { LiaAudioDescriptionSolid } from "react-icons/lia";
import { FaHashtag } from "react-icons/fa";
import { BsPersonVcardFill } from "react-icons/bs";
import { FaCoins } from "react-icons/fa6";
export default function ViewDetails({setEdit , data}){
    return(
        <div className="DetailsLocationFirst">
        <section className="Edait">
          <p className="DetailsInformatoinLocationTitle"> Details</p>
          <button onClick={()=>setEdit(false)} className="BtnEdait"> Edit</button>
        </section>
        <div className="DetalsContentFood">
            <section className="DetalsFile">
            <BsPersonVcardFill style={{color:"#1495cf"}} className="BsPersonVcardFill" />
            <p className="description"> {data.name}</p>
            <p className="TitleFileFood">name</p>
            </section>
            <div className="lineDetalsname"></div>

            <section className="DetalsFile">
            <FaCoins style={{color:"#f88d19"}} className="BsPersonVcardFill" />
            <p className="description"> {data.price}</p>
            <p className="TitleFileFood"> price</p>
            </section>
            <div className="lineDetalspri"></div>


            <section className="DetalsFile">
            <FaHashtag style={{color:"#60b246"}} className="BsPersonVcardFill" />
            <p className="description"> {data.quantity}</p>
            <p className="TitleFileFood"> quantity</p>
            </section>
            <div className="lineDetalsQun"></div>


            <section className="DetalsFile">
            <LiaAudioDescriptionSolid style={{color:"a71e4a" , fontSize:"50px"}} className="BsPersonVcardFill" />
            <p className="description1"> {data.description}</p>
            <p className="TitleFileFood">description</p>
            </section>
            
          </div>
      </div>
    )
}