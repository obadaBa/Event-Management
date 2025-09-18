import axios from "axios";
import { useEffect } from "react";
import { useState } from "react";
import Chart from "react-apexcharts";
import Cookies from "universal-cookie";
export default function BorderRadius() {
  const [category, setCategory] = useState([])
  const [data, setData] = useState([])
  const cookie = new Cookies('');
  const token = cookie.get('Barer');

  useEffect(() => {
    const month = []
    const number_of_events = []
    axios.get("http://192.168.101.124:8000/api/web/home/event/chart",{
      headers:{
        Accept: "*/*",
        'Content-Type': 'multipart/form-data',
        Authorization: "Bearer " + token
      }
    }).then((res) => {
      console.log(res)
        res.data.map((e) => {
        console.log('item', e)
        month.push(e.month)
        number_of_events.push(e.number_of_events
        )

      })
      setCategory(month)
      setData(number_of_events)

      console.log('month', month)
      console.log('number_of_events', number_of_events)

    }).catch(err => {
      console.log(err)
    })

  }, [])
  return (
    <div >

      <Chart
        options={{
          colors: ['#7BB5F9', '#7BB5F9'],
          chart: {
            id: "mychart"
          },
          xaxis: {
            categories: category
          }
        }}
        series={[{
          name: "This year",
          data: data
        },]}
        type="bar"
        width="100%"
        height="170"
      />
    </div>
  )

};

