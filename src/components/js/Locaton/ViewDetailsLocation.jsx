import { BsPersonVcardFill } from "react-icons/bs";
import { FaCoins } from "react-icons/fa6";
import { FaHourglassEnd } from "react-icons/fa6";
import { FaHourglassStart } from "react-icons/fa";
import { TiGroup } from "react-icons/ti";
import { useState } from "react";
export default function ViewDetailsLocation({setEaitLocation , data}){
    return(
        <div className="DetailsLocationFirst">
        <section className="Edait">
          <p className="DetailsInformatoinLocationTitle"> Details</p>
          <button onClick={()=>setEaitLocation(false)} className="BtnEdait"> Edit</button>
        </section>
        <div className="DetalsContent">
            <section className="DetalsFile">
            <BsPersonVcardFill style={{color:"#1495cf"}} className="BsPersonVcardFill" />
            <p className="NameValue"> {data.name}</p>
            <p className="TitleFile">name</p>
            </section>
            <div className="lineDetals"></div>

            <section className="DetalsFile">
            <FaCoins style={{color:"#f88d19"}} className="BsPersonVcardFill" />
            <p className="NameValue"> {data.hour_price}</p>
            <p className="TitleFile">hour price</p>
            </section>
            <div className="lineDetals"></div>

            <section className="DetalsFile">
            <FaHourglassEnd style={{color:"#60b246"}} className="BsPersonVcardFill" />
            <p className="NameValue"> {data.open_time}</p>
            <p className="TitleFile">open</p>
            </section>
            <div className="lineDetals"></div>

            <section className="DetalsFile">
            <FaHourglassStart style={{color:"#f33128"}} className="BsPersonVcardFill" />
            <p className="NameValue"> {data.close_time}</p>
            <p className="TitleFile">start</p>
            </section>
            <div className="lineDetals"></div>

            <section className="DetalsFile">
            <TiGroup style={{color:"a71e4a"}} className="BsPersonVcardFill" />
            <p className="NameValue"> {data.capacity}</p>
            <p className="TitleFile">capacity</p>
            </section>
            
          </div>
      </div>
    )
}