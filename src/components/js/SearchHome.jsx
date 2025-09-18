import axios from "axios";
import { useContext, useState } from "react"
import Cookies from "universal-cookie";
import { Admen } from "../../context/context";

export default function Search() {
    const cookie = new Cookies('');
    const token = cookie.get('Barer');
    const { searchs, setSearchs, setFilter } = useContext(Admen);

    async function search(e) {
        setSearchs({ ...searchs, [e.target.name]: e.target.value })
        try {
            let res = await axios.post('http://192.168.101.124:8000/api/web/home/search', {
                search: searchs.search
            }, {
                headers: {
                    Accept: "*/*",
                    Authorization: "Bearer " + token

                }
            });
            console.log(res);
            setFilter(res.data);
        } catch (err) {
            console.log(err);
        }
    }
    console.log(searchs)

    return (
        <div className="HomeSarch">
            <input
                className="HomeSarchinline"
                name="search"
                value={searchs.search}
                onChange={search}
                placeholder="search of admins..."
                type="text" />
            <div className="SarchIcone">
                <i className="fa-solid fa-magnifying-glass"></i></div>
        </div>
    )
}