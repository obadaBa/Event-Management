import { createContext, useState } from "react";
export const Admen = createContext({});
export default function AdmenProvider({children}){
    const [filter,setFilter] = useState([]);
    const[searchs , setSearchs] = useState({
        search:''
    });
    const[ id ,setId] = useState('');
    const[idUser , setIdUser] = useState(null);
    const[govrnate, setGovrnate] = useState ('1');
    const[accessoryId , setAccessoryId] = useState('');
    const[drinkId,setDrinkId]= useState('');
    const[locationId , setLocationId] = useState('');
    const[foodId , setFoodId] = useState('');
    let  [ edaad,setEdaad] = useState(0);
    let  [del , setDel] = useState(0);
    const[dele , setDele] = useState(0);
    const[delet1 , setDelet1] = useState(0);
    let[updatePhoto, setUpdatePhoto] = useState(0)
    const[firstShow,setFirstShow]=useState(true);
    const[firstShowLocation,setFirstShowLocation]=useState(true);
    const[firstShowFood,setFirstShowFood]=useState(true);
    const[showPoup, setShowPoup]= useState(false);
    const[firstShowDrink,setFirstShowDrink]=useState(true);
    const [url , setUrl] = useState('192.168.101.124')
    return(
        <Admen.Provider value={{filter,setFilter,searchs,setSearchs,id ,setId, idUser , setIdUser , govrnate , setGovrnate , accessoryId , setAccessoryId ,edaad , setEdaad ,del ,setDel , firstShow , setFirstShow ,drinkId , setDrinkId , dele , setDele , locationId , setLocationId ,
             delet1 , setDelet1,showPoup, setShowPoup , foodId , setFoodId ,
              firstShowLocation,setFirstShowLocation, firstShowFood,setFirstShowFood , firstShowDrink ,setFirstShowDrink , updatePhoto, setUpdatePhoto , url , setUrl }} >
                {children}</Admen.Provider>
    )

} 