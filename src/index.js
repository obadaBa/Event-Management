import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.css';
import './auth/forgot.css';
import './auth/verify.css';
import './auth/creat.css';
import './auth/Login.css';
import './all.min.css';
import './components/laoding/laoding.css';
import './components/css/SaidBar.css';
import './components/css/Card-information.css';
import './components/css/SearchHome.css';
import './components/css/HeaderHome.css';
import './components/css/Service.css';
import './components/css/Owners.css';
import './components/css/Admins.css';
import './pages/css/Home-page.css';
import './Welcome/css/welcome.css'
import './pop-up/css/Feedback.css'
import './pop-up/css/Download.css'
import './pop-up/css/Location.css'
import './pop-up/css/HostDetals.css'
import './pop-up/css/UserDetals.css'
import './pages/css/LocationsShow.css'
import './pop-up/css/location_add_new.css'
import './pages/css/Food.css'
import './pages/css/Drinks.css'
import './pages/css/Accessory.css'
import './pop-up/css/accessory_add_new.css'
import './pop-up/css/drink_add_new.css'
import './pop-up/css/food_add_new.css'
import './pages/css/rating_other.css'
import './pop-up/css/profile.css'
import  './pop-up/css/profile_gen.css'
import './pop-up/css/profile_wallet.css'
import './pop-up/css/profile_update.css'
import './pop-up/css/profile_add.css'
import App from './App';
import {BrowserRouter} from "react-router-dom";
import AdmenProvider from './context/context';

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
    <BrowserRouter>
    <AdmenProvider>
    <App />
    </AdmenProvider>
    </BrowserRouter>
);



