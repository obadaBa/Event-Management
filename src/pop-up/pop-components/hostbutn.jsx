export default function HostButn({data , index , setActive , active}){
const handeleClick = ()=> {
    setActive(index );
    
}
    return(
  <div  >
   <button onClick={handeleClick} className={active === index  ? "btnClicke":"btnDownhost"} >
    {data.name}</button>
 </div>

    )
}