import SaidBar from "../../components/js/SaidBar";
import BorderRadius from "../../components/js/chart";
import Search from "../../components/js/SearchHome";
import CardContainer from "../../components/js/CardContainer";
import ServiceContainer from "../../components/js/ServiceContainer";
import Admins from "../../components/js/Admins";
import HeaderContainer from "../../components/js/HeaderContainer";
import Owners from "../../components/js/Owners";
export default function Home() {
    return (
        <div className="homeContainer">
             <SaidBar/>
            <div className="HomeGroup1">
               
                <HeaderContainer/>
                <Search/>
                <div className="ContainerChart">
                    <BorderRadius />
                </div>
               <CardContainer/>
            </div>
            <div className="HomeGroup2">
              <ServiceContainer/>
            </div>
            <div className="HomeGroup3">
               <Owners/>
                <Admins/>
            </div>
        </div>
    )
}