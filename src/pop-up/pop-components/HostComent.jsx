import { RiStarSLine } from "react-icons/ri";
import { LiaStarSolid } from "react-icons/lia";
import axios from "axios";
import Cookies from "universal-cookie";
export default function HostComent({data}){
    const stars =Math.min(data.rate,5);
    const showGoldStars = Array.from({length : stars}).map((_,index)=>(
    <LiaStarSolid className='emptyStar' key={index} />));

    const showEmptyStars = Array.from({length : 5 - stars}).map((_,index)=>(
        <RiStarSLine className='emptyStar' key={index} />));
        const cookie = new Cookies('');
  const token = cookie.get('Barer');
        var id = data.feedback_id
        function delete1(){
            try{
              axios.delete(`http://192.168.101.124:8000/api/web/home/statistic/hosts/locations/feedbacks/${id}`,{
                headers:{
                    Accept: "application/json",
                    Authorization: "Bearer " + token
                }
              })
            }catch(err){
              console.log(err)
            }
        }
    return(
        <div className="comentContainer">
        <img className="ComentImg" src={data.profile_picture} alt="" />
        <div className="nameComentContainer">
         <h1 className="nameComent">{data.name}</h1>
         <p className = "coment"> {data.comment}</p>
        </div>
        <div style={{display:"block"}}>
        <div className="rating">
        {showGoldStars}
        {showEmptyStars}
        </div>
        <p className="date">{data.date}</p>
        <button onClick={delete1} className="btnDeleat">Delete</button>
        </div>
       
     </div>
    )
}