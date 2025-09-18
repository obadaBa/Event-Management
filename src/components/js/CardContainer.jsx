import { useContext, useEffect, useState } from 'react'
import Card from './Cardi-information'
import Cookies from 'universal-cookie';
import axios from 'axios';
import Downlod from '../../pop-up/js/Downlod';
import Location from '../../pop-up/js/Location';
import Feedbacks from '../../pop-up/js/Feedback';

export default function CardContainer() {
  const [card, setCard] = useState([]);
  const [showPop, setShowpop] = useState({
    show: false,
    index: null
  });
  const pops = [<Feedbacks setShowpop={setShowpop} />, <Downlod setShowpop={setShowpop} />, <Location setShowpop={setShowpop} />]

  const cookie = new Cookies('');
  const token = cookie.get('Barer');

  useEffect(() => {
    axios.get('http://192.168.101.124:8000/api/web/home/three/statistic', {
      headers: {
        Accept: "*/*",
        Authorization: "Bearer " + token
      }
    })
      .then((data) => setCard(data.data),

      )
      .catch((err) => console.log(err),)

  }, [])

  return (

    <div className="CardHome " >
      {card.map((e, key) => {
        return <Card icon={key} color={key} data={e} link={key} setShowpop={setShowpop} />
      })}

      {
        showPop.show && showPop.index >= 0 &&
        pops[showPop.index]
      }

    </div>

  )
}