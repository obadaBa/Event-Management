import imge3 from '../../../Asset/syria.jpg'
export default function ContactInformationContainer({data}){
    return(
        <div className="Information">
                <section className="OwnerNameContact">
                  <p className="NameContact">name</p>
                  <div className="LineContact"></div>
                  <p className="StayleName mt10">{data.name}</p>
                </section>
                <div style={{display:"block"}}>
                   <div className="EmailContact1">
                  <p className="EmaileTitle">Email</p>
                  <p className="EmaileTitle1 colorGray">{data.email}</p>
                </div>
                <div className="LineContact1 mlf50"></div>
                <div className="EmailContact">
                  <p className="EmaileTitle2">Phone</p>
                  <p className="EmaileTitle colorGray">{data.phone_number}</p>
                <img  className="Flag" src={imge3} alt="" />
                </div>
                </div>
              </div>
    )
}