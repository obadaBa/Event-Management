export default function LocationContainer({data,color}){
    const colors = ["LocationInformation1","LocationInformation2","LocationInformation3",
        "LocationInformation4","LocationInformation5","LocationInformation6","LocationInformation7"]
   const colors1 = ["color1","color2","color3","color4","color5","color6","color7",]
        return(
        <div className={colors[color]}>
        <div className="NameLocationContainer">
           <h1 className={"governorate " + (colors1[color])}> governorate:</h1>
           <p className="governorateName">{data.governorate}</p>
        </div>
        <div className="NameLocationContainer">
           <h1 className={"Adrees " + (colors1[color])}> Address:</h1>
           <p className="AdreesName">{data.address}</p>
        </div>

    </div>

    )
}